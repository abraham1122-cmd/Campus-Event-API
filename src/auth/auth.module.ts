


import { Module } from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { JwtModule, JwtSignOptions} from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

import { JwtStrategy } from './jwt.strategy.js';
import { UsersModule } from '../users/users.module.js';
import { AuthController } from './auth.controller.js';
import { ConfigModule, ConfigService } from '@nestjs/config'

@Module({

  imports: [
    PassportModule,
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_ACCESS_SECRET'),

        signOptions: { 
          

          expiresIn: configService.getOrThrow<JwtSignOptions['expiresIn']>('JWT_ACCESS_EXPIRES')
         }
      })
    }),
    UsersModule,

  ],




  providers: [AuthService, JwtStrategy],
  exports: [PassportModule],
  controllers: [AuthController]
})
export class AuthModule {}
