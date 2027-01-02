import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+?[0-9\s().-]{7,20}$/;

/** Platform super admin: global user.role, or email allowlisted in SUPER_ADMIN_EMAILS env. */
export function isSuperAdminUser(u: { role?: string; email?: string } | null | undefined) {
  if (!u) return false;
  if (u.role === 'super-admin') return true;
  const allow = (process.env.SUPER_ADMIN_EMAILS || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
  return !!u.email && allow.includes(u.email.toLowerCase());
}

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async requireSuperAdmin(payload: any) {
    const u = await this.prisma.user.findFirst({ where: { id: payload.sub, companyId: payload.companyId, isActive: true } });
    if (!u || !isSuperAdminUser(u)) throw new ForbiddenException('Super admin access required');
    return u;
  }

  private validate(b: any, creating: boolean) {
    const name = String(b?.name || '').trim();
    const email = String(b?.email || '').trim().toLowerCase();
    const phone = String(b?.phone || '').trim();
    const password = b?.password ? String(b.password) : '';
    if (name.length < 2 || name.length > 120) throw new BadRequestException('Company name is required (2-120 characters)');
    if (!emailRe.test(email)) throw new BadRequestException('Valid company email is required');
    if (!phoneRe.test(phone) || phone.replace(/\D/g, '').length < 7) throw new BadRequestException('Valid phone is required');
    if (creating && password.length < 8) throw new BadRequestException('Password is required (minimum 8 characters)');
    if (!creating && password && password.length < 8) throw new BadRequestException('Password must be at least 8 characters');
    let website: string | null = null;
    if (b?.website) {
      website = String(b.website).trim();
      if (!/^https?:\/\/[^\s]+\.[^\s]+$/i.test(website)) throw new BadRequestException('Website must be a valid http(s) URL');
    }
    let employeeStrength: number | null = null;
    if (b?.employeeStrength !== undefined && b?.employeeStrength !== null && b?.employeeStrength !== '') {
      employeeStrength = Number(b.employeeStrength);
      if (!Number.isInteger(employeeStrength) || employeeStrength < 0 || employeeStrength > 1000000)
        throw new BadRequestException('Employee strength must be a whole number between 0 and 1,000,000');
    }
    const description = b?.description ? String(b.description).trim().slice(0, 2000) : null;
    let logoUrl: string | null | undefined = undefined;
    if (b?.logoUrl !== undefined) {
      if (!b.logoUrl) logoUrl = null;
      else {
        logoUrl = String(b.logoUrl);
        const okData = /^data:image\/(png|jpeg|webp|svg\+xml);base64,[A-Za-z0-9+/=]+$/.test(logoUrl) && logoUrl.length <= 1000000;
        const okUrl = /^https:\/\/[^\s]+$/i.test(logoUrl) && logoUrl.length <= 2048;
        if (!okData && !okUrl) throw new BadRequestException('Logo must be a PNG/JPEG/WebP/SVG image up to ~750KB, or an https URL');
      }
    }
    return { name, email, phone, password, website, employeeStrength, description, logoUrl,
      legalName: b?.legalName ? String(b.legalName).trim().slice(0, 160) : null,
      address: b?.address ? String(b.address).trim().slice(0, 500) : null,
      ownerName: b?.ownerName ? String(b.ownerName).trim().slice(0, 120) : '' };
  }

  private shape(c: any) {
    const owner = (c.users || []).find((u: any) => ['owner', 'super-admin'].includes(u.role)) || (c.users || [])[0];
    return { id: c.id, name: c.name, slug: c.slug, legalName: c.legalName, description: c.description,
      logoUrl: c.logoUrl, employeeStrength: c.employeeStrength, email: c.email, phone: c.phone,
      website: c.website, address: c.address, timezone: c.timezone, currency: c.currency,
      owner: owner ? { id: owner.id, fullName: owner.fullName, email: owner.email, role: owner.role, isActive: owner.isActive } : null,
      userCount: c._count?.users ?? (c.users || []).length, createdAt: c.createdAt, updatedAt: c.updatedAt };
  }
  private include = { users: { orderBy: { createdAt: 'asc' as const }, select: { id: true, fullName: true, email: true, role: true, isActive: true } }, _count: { select: { users: true } } };

  async list(payload: any, q?: string) {
    await this.requireSuperAdmin(payload);
    const rows = await this.prisma.company.findMany({
      where: q ? { OR: [{ name: { contains: q, mode: 'insensitive' } }, { email: { contains: q, mode: 'insensitive' } }, { slug: { contains: q, mode: 'insensitive' } }] } : {},
      include: this.include, orderBy: { createdAt: 'desc' }, take: 200,
    });
    return rows.map((c) => this.shape(c));
  }

  async get(payload: any, id: string) {
    await this.requireSuperAdmin(payload);
    const c = await this.prisma.company.findUnique({ where: { id }, include: this.include });
    if (!c) throw new NotFoundException('Company not found');
    return this.shape(c);
  }

  async create(payload: any, b: any) {
    await this.requireSuperAdmin(payload);
    const v = this.validate(b, true);
    if (await this.prisma.company.findFirst({ where: { email: v.email } })) throw new ConflictException('A company with this email already exists');
    let slug = v.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'company';
    if (await this.prisma.company.findUnique({ where: { slug } })) slug = `${slug}-${Date.now().toString(36)}`;
    const hash = await bcrypt.hash(v.password, 12);
    const c = await this.prisma.$transaction((tx) => tx.company.create({
      data: { name: v.name, slug, legalName: v.legalName, description: v.description, logoUrl: v.logoUrl ?? null,
        employeeStrength: v.employeeStrength, email: v.email, phone: v.phone, website: v.website, address: v.address,
        users: { create: { fullName: v.ownerName || `${v.name} Admin`, email: v.email, passwordHash: hash, role: 'owner' } } },
      include: this.include,
    }));
    return this.shape(c);
  }

  async update(payload: any, id: string, b: any) {
    await this.requireSuperAdmin(payload);
    const v = this.validate(b, false);
    const existing = await this.prisma.company.findUnique({ where: { id }, include: this.include });
    if (!existing) throw new NotFoundException('Company not found');
    const clash = await this.prisma.company.findFirst({ where: { email: v.email, NOT: { id } } });
    if (clash) throw new ConflictException('A company with this email already exists');
    const owner = (existing.users || []).find((u: any) => ['owner', 'super-admin'].includes(u.role)) || (existing.users || [])[0];
    const hash = v.password ? await bcrypt.hash(v.password, 12) : null;
    const c = await this.prisma.$transaction(async (tx) => {
      const updated = await tx.company.update({ where: { id }, data: { name: v.name, legalName: v.legalName,
        description: v.description, ...(v.logoUrl !== undefined ? { logoUrl: v.logoUrl } : {}),
        employeeStrength: v.employeeStrength, email: v.email, phone: v.phone, website: v.website, address: v.address },
        include: this.include });
      if (owner) {
        await tx.user.update({ where: { id: owner.id }, data: { email: v.email, ...(v.ownerName ? { fullName: v.ownerName } : {}), ...(hash ? { passwordHash: hash } : {}) } });
        if (hash) await tx.refreshToken.updateMany({ where: { userId: owner.id, revokedAt: null }, data: { revokedAt: new Date() } });
      }
      return tx.company.findUnique({ where: { id }, include: this.include }).then((x) => x || updated);
    });
    return this.shape(c);
  }

  async remove(payload: any, id: string) {
    const me = await this.requireSuperAdmin(payload);
    if (me.companyId === id) throw new BadRequestException('You cannot delete your own super admin company');
    const existing = await this.prisma.company.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Company not found');
    await this.prisma.company.delete({ where: { id } }); // cascades users/branches/departments/roles
    return { ok: true, deleted: existing.name };
  }
}
