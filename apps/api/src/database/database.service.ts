import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private readonly pool: Pool | null;

  constructor() {
    const connectionString = process.env.DATABASE_URL;
    this.pool = connectionString
      ? new Pool({
          connectionString,
          ssl: connectionString.includes('sslmode=require')
            ? { rejectUnauthorized: false }
            : undefined,
          max: 5,
        })
      : null;
  }

  async check(): Promise<'connected' | 'not_configured' | 'error'> {
    if (!this.pool) return 'not_configured';
    try {
      await this.pool.query('SELECT 1');
      return 'connected';
    } catch {
      return 'error';
    }
  }

  query(text: string, params?: unknown[]) {
    if (!this.pool) throw new Error('DATABASE_URL is not configured');
    return this.pool.query(text, params as never[]);
  }

  async onModuleDestroy() {
    await this.pool?.end();
  }
}
