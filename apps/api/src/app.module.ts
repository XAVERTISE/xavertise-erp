import { Module } from '@nestjs/common';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthController } from './auth/auth.controller.js';
import { AuthService } from './auth/auth.service.js';
import { AuthGuard } from './auth/auth.guard.js';

@Module({
  imports: [PrismaModule],
  controllers: [AppController, AuthController],
  providers: [AppService, AuthService, AuthGuard ],
})
export class AppModule {}
