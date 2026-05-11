import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { AuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { AuthRepository } from './auth.repository';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Validate } from '../../validation/validate';
import {
  tokenExpiration,
  tokenType,
  userRoles,
} from '../../config/config.enum';
import { authRegister } from './interface/auth.interface';
import { AuthMapper } from './mapper/auth.mapper';
import { OrganizationRepository } from '../organization/organization.repository';

@Injectable()
export class AuthService {
  constructor(
    private authRepository: AuthRepository,
    private readonly validate: Validate,
    private readonly authMapper: AuthMapper,
    private readonly orgRepository: OrganizationRepository,
  ) {}
  async registerUser(authDto: authRegister) {
    try {
      // Step 1 - check user exists by email or not
      const user = await this.authRepository.getuserInfo(authDto.email);
      // step - 2 user exists then throw error
      if (user)
        throw new HttpException(
          'User already Exists',
          HttpStatus.ALREADY_REPORTED,
        );
      // hash password
      const hashSalt = 10;
      const hashPassword = await bcrypt.hash(authDto.password, hashSalt);
      // Insert into users table
      const insertUser = await this.authRepository.insertIntoUsers(
        authDto.email,
        hashPassword,
      );
      const userRole = await this.authRepository.insertIntoUsersrole(
        insertUser?.id,
        authDto.role,
      );
      const payload = {
        sub: insertUser?.id,
        email: insertUser?.email,
      };
      // 3. create jwt token - access token and refresh token
      const acc_token = this.validate.generateToken(
        payload,
        tokenType.acc_token,
        tokenExpiration.oneday,
      );
      const ref_token = this.validate.generateToken(
        payload,
        tokenType.ref_token,
        tokenExpiration.sevenday,
      );
      // const { password_hash, ...userwithoutpassword } = user;
      // // Step -4 store in server session
      // req.session.userId = user?.id;

      const respData = {
        user: { ...insertUser, email: authDto.email },
        role: userRole,
        token: {
          access_token: acc_token,
          refresh_token: ref_token,
        },
      };
      return this.authMapper.toRegisterLoginResponse(respData);
    } catch (e) {
      Logger.error('Error from loginInfo');
      throw e;
    }
  }

  async loginInfo(authDto: AuthDto) {
    let organizationInfo: any;
    try {
      // Step 1 - check user exists by email or not
      const user = await this.authRepository.getuserInfo(authDto.email);
      // step - 2 user not exists then throw error
      if (!user)
        throw new HttpException('User does not Exists', HttpStatus.NOT_FOUND);
      if (user && !user?.is_active)
        throw new HttpException('User is not  Active', HttpStatus.FORBIDDEN);
      // check password
      const isPasswordMatch = await bcrypt.compare(
        authDto.password,
        user.password_hash,
      );
      if (!isPasswordMatch)
        throw new HttpException('Invalid Credentials', HttpStatus.UNAUTHORIZED);

      const payload = {
        sub: user.id,
        email: user.email,
      };
      // 3. create jwt token - access token and refresh token
      const acc_token = this.validate.generateToken(
        payload,
        tokenType.acc_token,
        tokenExpiration.oneday,
      );
      const ref_token = this.validate.generateToken(
        payload,
        tokenType.ref_token,
        tokenExpiration.sevenday,
      );
      const userRole = await this.authRepository.getuserRoleInfo(user.id);
      if (userRole?.role != userRoles.patient && userRole?.org_id) {
        organizationInfo = await this.orgRepository.getOrganizationInfo(userRole.org_id);
      }
      const { password_hash, ...userwithoutpassword } = user;
      // Step -4 store in server session
      // req.session.userId = user?.id;

      const loginResp = {
        user: userwithoutpassword,
        role: userRole,
        ...(organizationInfo ? { organization: organizationInfo } : {}),
        token: {
          access_token: acc_token,
          refresh_token: ref_token,
        },
      };
      return this.authMapper.toRegisterLoginResponse(loginResp);
    } catch (e) {
      Logger.error('Error from loginInfo');
      throw e;
    }
  }

  findAll(token: string) {
    console.log('tokennnn ');
    return token;
  }

  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  update(id: number, updateAuthDto: UpdateAuthDto) {
    return `This action updates a #${id} auth`;
  }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
