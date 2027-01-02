import { BadRequestException, ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { PrismaService } from '../prisma/prisma.service.js';
import { isSuperAdminUser } from '../admin/admin.service.js';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const ACCESS_TOKEN_TTL_SECONDS = 15 * 60; // short-lived access JWT
export const REFRESH_TOKEN_TTL_DAYS = 30;

@Injectable()
export class AuthService {
  constructor(private prisma: PrismaService) {}

  private secret() {
    const s = process.env.JWT_SECRET;
    if (!s) throw new Error('JWT_SECRET not configured');
    return s;
  }

  sign(u: any) {
    const now = Math.floor(Date.now() / 1000);
    const h = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
    const p = Buffer.from(JSON.stringify({
      sub: u.id, companyId: u.companyId, email: u.email, role: u.role,
      type: 'access', iat: now, exp: now + ACCESS_TOKEN_TTL_SECONDS,
    })).toString('base64url');
    const sig = createHmac('sha256', this.secret()).update(h + '.' + p).digest('base64url');
    return h + '.' + p + '.' + sig;
  }

  verify(t: string) {
    const [h, p, s] = t.split('.');
    if (!h || !p || !s) throw new UnauthorizedException();
    const exp = createHmac('sha256', this.secret()).update(h + '.' + p).digest('base64url');
    if (s.length !== exp.length || !timingSafeEqual(Buffer.from(s), Buffer.from(exp))) throw new UnauthorizedException();
    const payload = JSON.parse(Buffer.from(p, 'base64url').toString());
    if (payload.type && payload.type !== 'access') throw new UnauthorizedException();
    if (payload.exp < Math.floor(Date.now() / 1000)) throw new UnauthorizedException('Token expired');
    return payload;
  }

  private hashRefresh(token: string) {
    return createHash('sha256').update(token).digest('hex');
  }

  /** Issue a new opaque refresh token; only its SHA-256 hash is stored. */
  private async issueRefreshToken(user: any, tx: any = this.prisma) {
    const token = randomBytes(48).toString('base64url');
    await tx.refreshToken.create({
      data: {
        userId: user.id,
        companyId: user.companyId,
        tokenHash: this.hashRefresh(token),
        expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_DAYS * 86400_000),
      },
    });
    return token;
  }

  private async session(user: any, company: any) {
    return {
      accessToken: this.sign(user),
      refreshToken: await this.issueRefreshToken(user),
      tokenType: 'Bearer',
      expiresIn: ACCESS_TOKEN_TTL_SECONDS,
      user: this.pub(user),
      company: { id: company.id, name: company.name, slug: company.slug },
    };
  }

  async register(b: any) {
    const { companyName, fullName, email, password } = b || {};
    if (!companyName || !fullName || !emailRe.test(email || '') || !password || password.length < 8)
      throw new BadRequestException('companyName, fullName, valid email and password min 8 required');
    const slug = companyName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    if (await this.prisma.company.findUnique({ where: { slug } })) throw new ConflictException('Company already exists');
    const hash = await bcrypt.hash(password, 12);
    const company = await this.prisma.$transaction(async (tx) =>
      tx.company.create({
        data: { name: companyName, slug, users: { create: { fullName, email: email.toLowerCase(), passwordHash: hash, role: 'owner' } } },
        include: { users: true },
      }));
    return this.session(company.users[0], company);
  }

  async login(b: any) {
    const { email, password } = b || {};
    if (!emailRe.test(email || '') || !password) throw new BadRequestException('Valid email and password required');
    const users = await this.prisma.user.findMany({ where: { email: email.toLowerCase(), isActive: true }, include: { company: true } });
    for (const u of users) {
      if (await bcrypt.compare(password, u.passwordHash)) return this.session(u, u.company);
    }
    throw new UnauthorizedException('Invalid credentials');
  }

  /** Rotate: old refresh token is revoked and a fresh pair is issued. Reuse of a revoked token revokes all user sessions. */
  async refresh(b: any) {
    const token = b?.refreshToken;
    if (!token || typeof token !== 'string') throw new BadRequestException('refreshToken required');
    const record = await this.prisma.refreshToken.findUnique({
      where: { tokenHash: this.hashRefresh(token) },
      include: { user: { include: { company: true } } },
    });
    if (!record) throw new UnauthorizedException('Invalid refresh token');
    if (record.revokedAt) {
      // Possible token theft/reuse: revoke every active session for this user.
      await this.prisma.refreshToken.updateMany({
        where: { userId: record.userId, revokedAt: null },
        data: { revokedAt: new Date() },
      });
      throw new UnauthorizedException('Refresh token reuse detected; all sessions revoked');
    }
    if (record.expiresAt < new Date() || !record.user.isActive) throw new UnauthorizedException('Refresh token expired');
    const user = record.user;
    const newToken = randomBytes(48).toString('base64url');
    await this.prisma.$transaction(async (tx) => {
      await tx.refreshToken.update({ where: { id: record.id }, data: { revokedAt: new Date() } });
      await tx.refreshToken.create({
        data: {
          userId: user.id, companyId: user.companyId,
          tokenHash: this.hashRefresh(newToken),
          expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_DAYS * 86400_000),
        },
      });
    });
    return {
      accessToken: this.sign(user),
      refreshToken: newToken,
      tokenType: 'Bearer',
      expiresIn: ACCESS_TOKEN_TTL_SECONDS,
      user: this.pub(user),
      company: { id: user.company.id, name: user.company.name, slug: user.company.slug },
    };
  }

  /** Logout revokes the presented refresh token (access JWT expires within 15 min). */
  async logout(b: any) {
    const token = b?.refreshToken;
    if (token && typeof token === 'string') {
      await this.prisma.refreshToken.updateMany({
        where: { tokenHash: this.hashRefresh(token), revokedAt: null },
        data: { revokedAt: new Date() },
      });
    }
    return { ok: true };
  }

  async me(payload: any) {
    const u = await this.prisma.user.findFirst({ where: { id: payload.sub, companyId: payload.companyId }, include: { company: true } });
    if (!u) throw new UnauthorizedException();
    return { user: this.pub(u), company: { id: u.company.id, name: u.company.name, slug: u.company.slug } };
  }

  pub(u: any) {
    return { id: u.id, companyId: u.companyId, email: u.email, fullName: u.fullName, role: u.role, isSuperAdmin: isSuperAdminUser(u) };
  }
}
