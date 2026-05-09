import { JwtService } from '@nestjs/jwt';

export class JwtHelper {
  constructor(private readonly jwtService: JwtService) {}

  //  If you have configured the JwtModule with your privateKey, the JwtService will use it automatically whenever you call this.jwtService.sign(payload).

  // However, for Asymmetric (RS256) signing, there is one small detail you must include to ensure it doesn't try to use the default (Symmetric) method.
  async generattoken(payload: any) {
    return this.jwtService.sign(payload);
  }
}
