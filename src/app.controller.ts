

import { SkipThrottle} from '@nestjs/throttler'

import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }


  @SkipThrottle()
@Get('health')
healthCheck() {
  return { status: 'OK' };
}
}
