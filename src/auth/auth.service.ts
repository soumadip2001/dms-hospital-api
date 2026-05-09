import { HttpException, HttpStatus, Injectable, Logger } from '@nestjs/common';
import { AuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { AuthRepository } from './auth.repository';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { Validate } from '../validation/validate';
import { tokenExpiration, tokenType } from '../config/config.enum';

@Injectable()
export class AuthService {
  constructor(
    private authRepository: AuthRepository,
    private readonly validate: Validate,
  ) {}
  async registerUser(authDto: AuthDto) {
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
      // const payload = {
      //   sub: insertUser?.id,
      //   email: insertUser.email,
      // };
      // 3. create jwt token - access token and refresh token
      // const acc_token = this.validate.generateToken(
      //   payload,
      //   tokenType.acc_token,
      //   tokenExpiration.oneday,
      // );
      // const ref_token = this.validate.generateToken(
      //   payload,
      //   tokenType.ref_token,
      //   tokenExpiration.sevenday,
      // );
      // const { password_hash, ...userwithoutpassword } = user;
      // // Step -4 store in server session
      // req.session.userId = user?.id;

      // return {
      //   user: userwithoutpassword,
      //   token: {
      //     access_token: acc_token,
      //     refresh_token: ref_token,
      //   },
      // };
      return insertUser;
    } catch (e) {
      Logger.error('Error from loginInfo');
      throw e;
    }
  }

  async loginInfo(authDto: AuthDto, req) {
    try {
      // Step 1 - check user exists by email or not
      const user = await this.authRepository.getuserInfo(authDto.email);
      // step - 2 user not exists then throw error
      if (!user)
        throw new HttpException('User does not Exists', HttpStatus.NOT_FOUND);
      if (user && !user?.is_active)
        throw new HttpException('User is not  Active', HttpStatus.FORBIDDEN);
      // check password
      // const isPasswordMatch = await bcrypt.compare(
      //   user.password,
      //   authDto.password,
      // );
      // if (!isPasswordMatch)
      //   throw new HttpException('Invalid Credentials', HttpStatus.UNAUTHORIZED);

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
      const { password_hash, ...userwithoutpassword } = user;
      // Step -4 store in server session
      req.session.userId = user?.id;

      return {
        user: userwithoutpassword,
        token: {
          access_token: acc_token,
          refresh_token: ref_token,
        },
      };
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
