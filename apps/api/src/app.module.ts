import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthController } from './auth/auth.controller.js';
import { AuthService } from './auth/auth.service.js';
import { AuthGuard } from './auth/auth.guard.js';
import { OrganizationController } from './organization/organization.controller.js';
import { OrganizationService } from './organization/organization.service.js';

@Module({
  imports: [PrismaModule],
  controllers: [AppController, AuthController, OrganizationController],
  providers: [AppService, AuthService, AuthGuard, OrganizationService],
})
export class AppModule {}
