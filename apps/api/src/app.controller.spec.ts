import { describe, expect, it } from 'vitest';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DatabaseService } from './database/database.service.js';

describe('AppController', () => {
  it('should return the API health status', async () => {
    const database = { check: async () => 'not_configured' } as unknown as DatabaseService;
    const appController = new AppController(new AppService(database));

    await expect(appController.getHealth()).resolves.toEqual({
      status: 'ok',
      message: 'API is running',
      database: 'not_configured',
    });
  });
});
