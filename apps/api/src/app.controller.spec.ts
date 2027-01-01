import { describe, expect, it } from 'vitest';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { PrismaService } from './prisma/prisma.service.js';

describe('AppController', () => {
  it('should return the API health status', async () => {
    const database = { $queryRaw: async () => [] } as unknown as PrismaService;
    const appController = new AppController(new AppService(database));

    await expect(appController.getHealth()).resolves.toEqual({
      status: 'ok',
      message: 'API is running',
      database: 'connected',
    });
  });
});
