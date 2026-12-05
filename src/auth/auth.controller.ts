


import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  UseGuards,
} from "@nestjs/common";
import type { Request } from "express";

import { AuthService } from "./auth.service.js";
import { RegisterDto } from "./dto/register.dto.js";
import { LoginDto } from "./dto/login.dto.js";
import { JwtAuthGuard } from "./guards/jwt-auth.guards.js";
import { RefreshTokenDto } from "./dto/refresh-token.dto.js";
import { Public } from "./decorators/public.decorator.js";

import { ApiBearerAuth } from "@nestjs/swagger";
import { Throttle } from "@nestjs/throttler";


interface AuthenticatedRequest extends Request {
  user: {
    userId: number;
    email: string;
  };
}


@ApiBearerAuth()
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}


  @Public()
  @Post("register")
  register(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto);
  }



  @Public()
  @Throttle({
    default: {
      limit: 5,
      ttl: 60000,
    }
  })
  @Post("login")
  login(@Body() loginDto: LoginDto) {
    return this.authService.login(
      loginDto.email,
      loginDto.password,
    );
  }

  // @UseGuards(JwtAuthGuard)
  @Get("profile")
  getProfile(@Req() req: any) {
    return req.user;
  }

  @Public()
  @Post("refresh")
  refresh(@Body() refreshTokenDto: RefreshTokenDto){
    return this.authService.refreshTokens(refreshTokenDto.refreshToken);
  }


  @Post("logout")
logout(@Body() refreshTokenDto: RefreshTokenDto) {
  return this.authService.logout(
    refreshTokenDto.refreshToken,
  );
}
}