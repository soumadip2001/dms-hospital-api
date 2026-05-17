import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { AuthModule } from './modules/auth/auth.module';
import { FilesModule } from './modules/files/files.module';

import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';

import { Validate } from './validation/validate';
import { AuthMiddleware } from './middleware/auth.middleware';
import { AuthGuard } from './guard/auth.guard';
import { AppointmentModule } from './modules/appointment/appointment.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRoot({
      type: process.env.DB_TYPE as any,
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_DATABASE,
      autoLoadEntities: true,
      synchronize: false,
      logging: true,
    }),

    AuthModule,
    FilesModule,
    AppointmentModule,

    JwtModule.registerAsync({
      global: true,
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const privateKeyBase64 = configService.get<string>('JWT_PRIVATE_KEY');
        const publicKeyBase64 = configService.get<string>('JWT_PUBLIC_KEY');

        if (!privateKeyBase64 || !publicKeyBase64) {
          throw new Error('JWT keys are missing in environment variables!');
        }

        return {
          privateKey: Buffer.from(privateKeyBase64, 'base64').toString('utf-8'),
          publicKey: Buffer.from(publicKeyBase64, 'base64').toString('utf-8'),
          signOptions: {
            algorithm: 'RS256',
          },
        };
      },
    }),
  ],

  controllers: [AppController],
  providers: [
    AppService,
    Validate,
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthMiddleware)
      // .exclude('auth')
      .forRoutes('document','organization', 'appointment');
  }
}
