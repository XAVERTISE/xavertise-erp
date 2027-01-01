import { Module } from '@nestjs/common';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DatabaseModule } from './database/database.module.js';
import { AuthController } from './auth/auth.controller.js';
import { AuthService } from './auth/auth.service.js';
import { AuthGuard } from './auth/auth.guard.js';
import { PrismaService } from './prisma/prisma.service.js';

@Module({
  imports: [DatabaseModule],
  controllers: [AppController, AuthController],
  providers: [AppService, AuthService, AuthGuard, PrismaService],
})
export class AppModule {}
