

// import { NestExpressApplication } from '@nestjs/platform-express';
// import { join } from 'path';
// import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

// import { NestFactory } from '@nestjs/core';
// import { AppModule, ObserveInstrument } from './app.module.js';

// import { ValidationPipe } from '@nestjs/common';

// import helmet from 'helmet';
// import { GlobalExceptionFilter } from './common/filter/global-exceptions.filter.js';
// import { TimingInterceptor } from './common/timing/timing.interceptor.js';

// import { ConfigService } from '@nestjs/config';

// async function bootstrap() {
//   const app = await NestFactory.create<NestExpressApplication>(AppModule, {
//     instrument: ObserveInstrument,
//   });

//   app.useStaticAssets(join(process.cwd(), 'uploads'), {
//     prefix: '/uploads'
//   });

//   const configService = app.get(ConfigService);
//   const Port = configService.get<number>('PORT', 3001)
//   await app.listen(Port);

//   app.use(helmet());

//   app.useGlobalFilters(
//     new GlobalExceptionFilter()
    
//   )

//   app.useGlobalInterceptors(
//     new TimingInterceptor()
//   )

   
//    app.setGlobalPrefix("api");

//    app.enableCors({
//     origin: ['http://localhost:3000'],

//     credentials: true
    
//   });

//    app.useGlobalPipes(

//     new ValidationPipe({
//       whitelist: true,
//       forbidNonWhitelisted: true, 
//       transform: true
//     })
//    )



//    const config = new DocumentBuilder()
//   .setTitle('Campus Event API')
//   .setDescription('Campus Event API documentation')
//   .setVersion('1.0')
//   .addBearerAuth()
//   .build();

//     const document = SwaggerModule.createDocument(app, config);

//     SwaggerModule.setup('api/docs', app, document);



   
//    const port = process.env.PORT ?? 3001;

//   await app.listen(port);
// }
// await bootstrap();











import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module.js';
import { ValidationPipe } from '@nestjs/common';
import helmet from 'helmet';
import { GlobalExceptionFilter } from './common/filter/global-exceptions.filter.js';
import { TimingInterceptor } from './common/timing/timing.interceptor.js';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(
    AppModule,
    {
      instrument: ObserveInstrument,
    },
  );

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT', 3001);

  // Serve uploaded files
  app.useStaticAssets(join(process.cwd(), 'uploads'), {
    prefix: '/uploads/',
  });

  // Security
  app.use(helmet());

  // Global prefix
  app.setGlobalPrefix('api');

  // CORS
  app.enableCors({
    origin: ['http://localhost:3000'],
    credentials: true,
  });

  // Exception filter
  app.useGlobalFilters(new GlobalExceptionFilter());

  // Timing interceptor
  app.useGlobalInterceptors(new TimingInterceptor());

  // Validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Swagger
  const config = new DocumentBuilder()
    .setTitle('Campus Event API')
    .setDescription('Campus Event API documentation')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  // Start server ONCE
  await app.listen(port);

  console.log(`Application running on http://localhost:${port}`);
}

bootstrap();
