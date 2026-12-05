

import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { EventsModule } from './events/events.module.js';
import { LoggerMiddleware } from './middleware/middleware.logger.js';
import { UsersModule } from './users/users.module.js';
import { AuthModule } from './auth/auth.module.js';

import { ConfigModule } from '@nestjs/config';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './auth/guards/jwt-auth.guards.js';

import { ThrottlerModule } from '@nestjs/throttler';
import { MailModule } from './mail/mail.module.js';
import { UploadsModule } from './uploads/uploads.module.js';
import { TasksModule } from './tasks/tasks.module.js';
import { RequestIdMiddleware } from './middleware/request-id.middleware.js'
import { EventPolicy } from "./events/policies/event.policy.js";



export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [


    ThrottlerModule.forRoot([
      {
        ttl: 60000,
        limit: 100
      }
    ]),

    
    // Distributed tracing, auto-correlated logs, request/job metrics, error
    // telemetry, alarms, and more — out of the box. Sign up at https://observe.nestjs.com,
    // then run `npx @nestjs/observe link` to write your key pair into .env.
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'campus-event-api',

  
    }),
    EventsModule,
    UsersModule,
    AuthModule,

    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    MailModule,

    UploadsModule,

    TasksModule
  ],
  controllers: [AppController],
  providers: [

     {
      provide: APP_GUARD,
      useClass: JwtAuthGuard
     },
    
   AppService,
   EventPolicy
  
  ],


})
export class AppModule implements NestModule {

  configure(consumer: MiddlewareConsumer) {

    consumer
    .apply(LoggerMiddleware, RequestIdMiddleware)
    .forRoutes("*")
    
  }
}
