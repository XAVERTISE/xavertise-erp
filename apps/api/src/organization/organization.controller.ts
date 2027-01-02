import { Body, Controller, Get, Param, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard.js';
import { OrganizationService } from './organization.service.js';

@UseGuards(AuthGuard)
@Controller('organization')
export class OrganizationController {
  constructor(private org: OrganizationService) {}
  @Get() profile(@Req() r: any) { return this.org.profile(r.user); }
  @Patch() update(@Req() r: any, @Body() b: any) { return this.org.updateProfile(r.user, b); }
  @Get('branches') branches(@Req() r: any) { return this.org.branches(r.user); }
  @Post('branches') createBranch(@Req() r: any, @Body() b: any) { return this.org.createBranch(r.user, b); }
  @Get('departments') departments(@Req() r: any) { return this.org.departments(r.user); }
  @Post('departments') createDepartment(@Req() r: any, @Body() b: any) { return this.org.createDepartment(r.user, b); }
  @Get('users') users(@Req() r: any) { return this.org.users(r.user); }
  @Patch('users/:id/active') setActive(@Req() r: any, @Param('id') id: string, @Body() b: any) {
    return this.org.setUserActive(r.user, id, !!b?.isActive);
  }
  @Get('roles') roles(@Req() r: any) { return this.org.roles(r.user); }
  @Post('users/:id/roles') assignRole(@Req() r: any, @Param('id') id: string, @Body() b: any) {
    return this.org.assignRole(r.user, id, b?.roleId);
  }
}
