import { BadRequestException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

export const PERMISSIONS = [
  'organization:read','organization:write','branches:read','branches:write',
  'departments:read','departments:write','users:read','users:write','roles:read','roles:write',
  'products:read','products:write','inventory:read','inventory:write','procurement:read','procurement:write',
  'production:read','production:write','logistics:read','logistics:write','sales:read','sales:write',
  'finance:read','finance:write','hr:read','hr:write','reports:read',
];
const ALL = PERMISSIONS;
const READ = PERMISSIONS.filter((p) => p.endsWith(':read'));
export const SYSTEM_ROLES: Record<string, string[]> = {
  'super-admin': ALL, 'organization-owner': ALL, administrator: ALL,
  'finance-manager': [...READ, 'finance:write', 'sales:write'],
  'sales-manager': [...READ, 'sales:write'],
  'production-manager': [...READ, 'production:write', 'inventory:write'],
  'inventory-manager': [...READ, 'inventory:write', 'products:write'],
  'logistics-manager': [...READ, 'logistics:write', 'inventory:write'],
  'hr-manager': [...READ, 'hr:write', 'users:write'],
  employee: READ, auditor: READ,
};

@Injectable()
export class OrganizationService {
  constructor(private prisma: PrismaService) {}

  async ensureDefaults(companyId: string) {
    for (const key of PERMISSIONS) {
      await this.prisma.permission.upsert({ where: { key }, update: {}, create: { key } });
    }
    for (const [slug, keys] of Object.entries(SYSTEM_ROLES)) {
      const name = slug.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');
      const role = await this.prisma.role.upsert({
        where: { companyId_slug: { companyId, slug } }, update: {},
        create: { companyId, slug, name },
      });
      const perms = await this.prisma.permission.findMany({ where: { key: { in: keys } } });
      await this.prisma.rolePermission.createMany({
        data: perms.map((p) => ({ roleId: role.id, permissionId: p.id })), skipDuplicates: true,
      });
    }
  }

  async require(user: any, permission: string) {
    if (['owner', 'super-admin', 'organization-owner', 'administrator'].includes(user.role)) return;
    const found = await this.prisma.userRole.findFirst({
      where: { userId: user.sub, role: { companyId: user.companyId, permissions: { some: { permission: { key: permission } } } } },
    });
    if (!found) throw new ForbiddenException(`Missing permission ${permission}`);
  }

  async profile(user: any) {
    await this.require(user, 'organization:read');
    await this.ensureDefaults(user.companyId);
    const company = await this.prisma.company.findUnique({ where: { id: user.companyId } });
    if (!company) throw new NotFoundException('Company not found');
    return company;
  }

  async updateProfile(user: any, b: any) {
    await this.require(user, 'organization:write');
    const data: any = {};
    for (const k of ['name','legalName','email','phone','website','address','timezone','currency']) {
      if (b?.[k] !== undefined) data[k] = b[k] === '' ? null : b[k];
    }
    if (!Object.keys(data).length) throw new BadRequestException('No fields to update');
    return this.prisma.company.update({ where: { id: user.companyId }, data });
  }

  async branches(user: any) {
    await this.require(user, 'branches:read');
    return this.prisma.branch.findMany({ where: { companyId: user.companyId }, orderBy: { name: 'asc' } });
  }
  async createBranch(user: any, b: any) {
    await this.require(user, 'branches:write');
    if (!b?.name) throw new BadRequestException('name required');
    return this.prisma.branch.create({ data: { companyId: user.companyId, name: b.name, code: b.code || null, address: b.address || null, city: b.city || null, country: b.country || null } });
  }
  async departments(user: any) {
    await this.require(user, 'departments:read');
    return this.prisma.department.findMany({ where: { companyId: user.companyId }, include: { branch: true }, orderBy: { name: 'asc' } });
  }
  async createDepartment(user: any, b: any) {
    await this.require(user, 'departments:write');
    if (!b?.name) throw new BadRequestException('name required');
    if (b.branchId) {
      const branch = await this.prisma.branch.findFirst({ where: { id: b.branchId, companyId: user.companyId } });
      if (!branch) throw new BadRequestException('Branch not in your company');
    }
    return this.prisma.department.create({ data: { companyId: user.companyId, name: b.name, code: b.code || null, branchId: b.branchId || null } });
  }
  async users(user: any) {
    await this.require(user, 'users:read');
    const rows = await this.prisma.user.findMany({
      where: { companyId: user.companyId },
      include: { branch: true, department: true, userRoles: { include: { role: true } } },
      orderBy: { fullName: 'asc' },
    });
    return rows.map(({ passwordHash, ...u }: any) => u);
  }
  async setUserActive(user: any, id: string, isActive: boolean) {
    await this.require(user, 'users:write');
    const target = await this.prisma.user.findFirst({ where: { id, companyId: user.companyId } });
    if (!target) throw new NotFoundException('User not found');
    const updated = await this.prisma.user.update({ where: { id }, data: { isActive } });
    const { passwordHash, ...pub } = updated as any;
    return pub;
  }
  async roles(user: any) {
    await this.require(user, 'roles:read');
    await this.ensureDefaults(user.companyId);
    return this.prisma.role.findMany({
      where: { companyId: user.companyId },
      include: { permissions: { include: { permission: true } } }, orderBy: { name: 'asc' },
    });
  }
  async assignRole(user: any, userId: string, roleId: string) {
    await this.require(user, 'roles:write');
    const [target, role] = await Promise.all([
      this.prisma.user.findFirst({ where: { id: userId, companyId: user.companyId } }),
      this.prisma.role.findFirst({ where: { id: roleId, companyId: user.companyId } }),
    ]);
    if (!target || !role) throw new NotFoundException('User or role not found in your company');
    await this.prisma.userRole.upsert({
      where: { userId_roleId: { userId, roleId } }, update: {}, create: { userId, roleId },
    });
    return { ok: true, userId, role: role.slug };
  }
}
