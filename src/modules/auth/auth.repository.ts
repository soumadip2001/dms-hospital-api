import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { UserRoles } from './entities/user_roles.entity';
import { userRoles } from '../../config/config.enum';

@Injectable()
export class AuthRepository {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(UserRoles)
    private userRolesRepository: Repository<UserRoles>,
  ) {}
  async insertIntoUsers(
    email: string,
    password: string,
    phone: string = '',
    isactive: boolean = true,
  ) {
    try {
      const insertUser = await this.userRepository.save({
        email,
        phone: phone,
        password_hash: password,
        is_active: isactive,
      });
      return insertUser;
    } catch (error) {
      Logger.error('Error inserting user');
      throw error;
    }
  }
  async insertIntoUsersrole(
    userid: string,
    role: string = userRoles.patient,
    orgid: string | null = null,
  ) {
    try {
      const insertUser = await this.userRolesRepository.save({
        user_id: userid,
        role,
        is_verified: true,
        org_id: orgid,
      });
      return insertUser;
    } catch (error) {
      Logger.error('Error inserting user');
      throw error;
    }
  }
  async getuserInfo(email: string) {
    try {
      const user = await this.userRepository.findOne({
        where: { email },
        select: ['id', 'email', 'password_hash', 'is_active'],
      });
      // const query = `select * from users where email = ${email}`
      // const user = await this.userRepository.query(query);
      return user;
    } catch (e) {
      Logger.error('Error from getUser info');
      throw e;
    }
  }

  async getuserRoleInfo(userid: string) {
    try {
      const userRoleInfo = await this.userRolesRepository.findOne({
        where: { user_id: userid },
        select: [
          'id',
          'user_id',
          'role',
          'org_id',
          'is_verified',
          'granted_at',
          'revoked_at',
        ],
      });
      return userRoleInfo;
    } catch (e: any) {
      Logger.error('Error from getUser getuserRoleInfo', e);
      throw e;
    }
  }
  async getuserInfoById(id: string) {
    try {
      const user = await this.userRepository.findOne({
        where: { id },
        select: ['id', 'email', 'is_active'],
      });
      return user;
    } catch (e) {
      Logger.error('Error from getUser info');
      throw e;
    }
  }
}
