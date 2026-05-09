import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
// import { ValidationPipe } from '@nestjs/common';
// import * as morgan from 'morgan'; // Import the morgan library
// import { ValidationPipe } from '@nestjs/common/pipes/validation.pipe';
import { AllExceptionsFilter } from './filters/global_catch.interceptor';
import { LoggingInterceptor } from './interceptor/logging.interceptor';
import { ResponseInterceptor } from './interceptor/response.interceptor';
// import session from 'express-session';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('/api');
  const config = new DocumentBuilder()
    .setTitle('Files Folder Api')
    .setDescription('API documentation for files and folder')
    .setVersion('1.0')
    .addBearerAuth() // If your API uses bearer authentication
    .build();

  // Register Global Interceptor
  app.useGlobalInterceptors(new LoggingInterceptor());

  // Register Global Filter not using DI
  app.useGlobalFilters(new AllExceptionsFilter());

  // Register response interceptor not using DI prefer to use in module for DI
  app.useGlobalInterceptors(new ResponseInterceptor());

  // app.use(
  //   session({
  //     secret: 'secret',
  //     resave: false,
  //     saveUninitialized: false,
  //     cookie: { secure: false }, // true only in https
  //   }),
  // );

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api-docs', app, document); // Access UI at http://localhost:3000/api-docs

  interface LogEntry {
    method: string;
    url: string;
    status: number;
    contentLength: string | undefined;
    responseTime: number;
    remoteAddr: string;
    date: string;
  }

  // Global logging for
  // app.use(
  //   morgan((tokens: any, req: any, res: any): string => {
  //     const logEntry: LogEntry = {
  //       method: tokens.method(req, res),
  //       url: tokens.url(req, res),
  //       status: Number(tokens.status(req, res)),
  //       contentLength: tokens.res(req, res, 'content-length'),
  //       responseTime: Number(tokens['response-time'](req, res)),
  //       remoteAddr: tokens['remote-addr'](req, res),
  //       date: tokens.date(req, res, 'iso'),
  //     };
  //     return JSON.stringify(logEntry);
  //   }),
  // );

  //validation for dto
  // app.useGlobalPipes(
  //   new ValidationPipe({
  //     whitelist: true,
  //     forbidNonWhitelisted: true,
  //     transform: true,
  //   }),
  // );
  // app.enableCors();
  app.enableCors({
    origin: 'http://localhost:5173',
    credentials: true,
  });
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
