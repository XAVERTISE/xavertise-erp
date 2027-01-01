import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common'; import { AuthService } from './auth.service.js'; import { AuthGuard } from './auth.guard.js';
const hits=new Map<string,{n:number,t:number}>(); function rate(req:any){ const k=req.ip||'x'; const now=Date.now(); const h=hits.get(k); if(!h||now-h.t>60000){hits.set(k,{n:1,t:now});return;} if(++h.n>20) throw new Error('Too many requests'); }
@Controller('auth') export class AuthController { constructor(private auth:AuthService){}
 @Post('register-company') register(@Body() b:any,@Req() r:any){ rate(r); return this.auth.register(b); }
 @Post('login') login(@Body() b:any,@Req() r:any){ rate(r); return this.auth.login(b); }
 @Post('logout') logout(){ return {ok:true}; }
 @UseGuards(AuthGuard) @Get('me') me(@Req() r:any){ return this.auth.me(r.user); }
}
