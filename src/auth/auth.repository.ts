import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AuthRepository {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}
  async insertIntoUsers(
    email: string,
    password: string,
    phone: string = '',
    isactive: boolean = true,
  ) {
    try {
      const insertUser = await this.userRepository.insert({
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
