import { Controller, Get, Req, Post, Body, UseGuards, } from '@nestjs/common';
import {JwtAuthGuard} from '../auth/guards/jwt-auth-guard'
import { AuthService } from './auth.service';
import {LoginDto} from './dto/login.dto'
import {RegisterDto} from './dto/register.dto'
import {CurrentUser} from './decorators/current-user-decorator'
import type {AuthenticatedRequest} from './interfaces/jwt-payload.interface'
import  {AuthTokenService} from '../auth-token/auth-token.service'

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService:AuthService,
     private readonly tokenService:AuthTokenService,
  ) {}

  @Post('register')
  register(
    @Body()
    dto: RegisterDto,
  ) {
    return this.authService.register(
      dto,
    );
  }

  @Post('login')
  login(
    @Body()
    dto: LoginDto,
  ) {
    return this.authService.login(
      dto,
    );
  }



  @Get('profile')
profile(
  @CurrentUser()
  user: any,
) {
  return user;
}

@Post('logout')
@UseGuards(JwtAuthGuard)
async logout(
  @Req() req: AuthenticatedRequest,
) {
  await this.tokenService.revoke(
    req.user.jti,
  );

  return { success: true };
}
}