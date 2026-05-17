import {
  CanActivate,
  ExecutionContext,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthRepository } from '../modules/auth/auth.repository';
import { tokenType } from '../config/config.enum';
import { IS_PUBLIC_KEY } from '../decorator/ispublic.decorator';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly authRepository: AuthRepository,
    private reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    try {
      // Attach user info to request
      const isPublic = this.reflector.getAllAndOverride<boolean>(
        IS_PUBLIC_KEY,
        [context.getHandler(), context.getClass()],
      );

      // Skip guard
      if (isPublic) {
        return true;
      }

      if (request.user.type !== tokenType.acc_token) {
        throw new UnauthorizedException('Invalid token type');
      }
      // Attach user info to request
      request.userInfo = await this.authRepository.getuserInfoById(
        request?.user?.payload?.sub,
      );
      return true;
    } catch (err: any) {
      Logger.error('error from auth guard --', err.stack);
      throw new UnauthorizedException('Invalid token');
    }
    // return true;
  }
}
