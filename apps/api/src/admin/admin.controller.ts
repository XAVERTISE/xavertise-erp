import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import { AdminService } from './admin.service.js';

/** Platform Super Admin only — enforced in AdminService.requireSuperAdmin on every route. */
@UseGuards(AuthGuard)
@Controller('admin/companies')
export class AdminController {
  constructor(private admin: AdminService) {}
  @Get() list(@Req() r: any, @Query('q') q?: string) { return this.admin.list(r.user, q); }
  @Get(':id') get(@Req() r: any, @Param('id') id: string) { return this.admin.get(r.user, id); }
  @Post() create(@Req() r: any, @Body() b: any) { return this.admin.create(r.user, b); }
  @Patch(':id') update(@Req() r: any, @Param('id') id: string, @Body() b: any) { return this.admin.update(r.user, id, b); }
  @Delete(':id') remove(@Req() r: any, @Param('id') id: string) { return this.admin.remove(r.user, id); }
}
