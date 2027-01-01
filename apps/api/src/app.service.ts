import { Injectable } from '@nestjs/common';
import { DatabaseService } from './database/database.service.js';

@Injectable()
export class AppService {
  constructor(private readonly database: DatabaseService) {}

  async getHealth() {
    const db = await this.database.check();
    return {
      status: db === 'error' ? 'degraded' : 'ok',
      message: 'API is running',
      database: db,
    };
  }
}
