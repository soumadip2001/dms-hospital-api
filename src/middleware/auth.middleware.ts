import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { Validate } from 'src/validation/validate';

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(private readonly validate: Validate) {}

  async use(req: Request, res: Response, next: NextFunction) {
    
    const authHeader = req.headers['authorization'];
    if (!authHeader) {
      throw new UnauthorizedException('Authorization header missing');
    }
    const token = authHeader.split(' ')[1];

    if (!token) {
      throw new UnauthorizedException('Token missing');
    }
    const tokenInfo = await this.validate.validateToken(token);
    (req as any).user = tokenInfo;
    next();
  }
}
