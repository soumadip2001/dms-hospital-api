import { Global, Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { AuthRepository } from './auth.repository';
import { Validate } from '../../validation/validate';
import { UserRoles } from './entities/user_roles.entity';
import { AuthMapper } from './mapper/auth.mapper';

@Global()
@Module({
  imports: [TypeOrmModule.forFeature([User, UserRoles])],
  controllers: [AuthController],
  providers: [AuthService, AuthRepository, Validate, AuthMapper],
  exports: [AuthRepository],
})
export class AuthModule {}
