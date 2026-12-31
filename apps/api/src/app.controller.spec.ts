import { describe, expect, it } from 'vitest';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

describe('AppController', () => {
  it('should return the API health status', () => {
    const appService = new AppService();
    const appController = new AppController(appService);

    expect(appController.getHealth()).toEqual({
      status: 'ok',
      message: 'API is running',
    });
  });
});
