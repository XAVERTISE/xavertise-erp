import { Body, Controller, Get, HttpException, HttpStatus, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthGuard } from './auth.guard.js';

// In-memory fixed-window rate limit for auth endpoints (per IP + route).
// Single Render instance for MVP; move to Redis/shared store when scaling out.
const WINDOW_MS = 15 * 60 * 1000;
const LIMITS: Record<string, number> = {
  login: 20,
  'register-company': 10,
  refresh: 60,
  logout: 60,
};
const hits = new Map<string, { n: number; resetAt: number }>();

function rateLimit(req: any, route: string) {
  const ip = req.ip || req.headers?.['x-forwarded-for']?.split(',')[0]?.trim() || 'unknown';
  const key = `${route}:${ip}`;
  const now = Date.now();
  let h = hits.get(key);
  if (!h || now >= h.resetAt) {
    h = { n: 0, resetAt: now + WINDOW_MS };
    hits.set(key, h);
  }
  h.n += 1;
  if (hits.size > 10000) {
    for (const [k, v] of hits) if (now >= v.resetAt) hits.delete(k);
  }
  if (h.n > (LIMITS[route] ?? 20)) {
    throw new HttpException(
      { statusCode: HttpStatus.TOO_MANY_REQUESTS, message: 'Too many requests, try again later', retryAfterSeconds: Math.ceil((h.resetAt - now) / 1000) },
      HttpStatus.TOO_MANY_REQUESTS,
    );
  }
}

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  @Post('register-company')
  register(@Body() b: any, @Req() r: any) {
    rateLimit(r, 'register-company');
    return this.auth.register(b);
  }

  @Post('login')
  login(@Body() b: any, @Req() r: any) {
    rateLimit(r, 'login');
    return this.auth.login(b);
  }

  @Post('refresh')
  refresh(@Body() b: any, @Req() r: any) {
    rateLimit(r, 'refresh');
    return this.auth.refresh(b);
  }

  @Post('logout')
  logout(@Body() b: any, @Req() r: any) {
    rateLimit(r, 'logout');
    return this.auth.logout(b);
  }

  @UseGuards(AuthGuard)
  @Get('me')
  me(@Req() r: any) {
    return this.auth.me(r.user);
  }
}
