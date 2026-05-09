import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class Validate {
  private publicKey: string;

  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
  ) {
    const publicKeyBase64 = this.configService.get<string>('JWT_PUBLIC_KEY');

    this.publicKey = Buffer.from(publicKeyBase64!, 'base64').toString('utf-8');
    console.log(' private key ', this.publicKey);
  }

  // Generate JWT
  generateToken(payload: any, tokenType: string, expiresIn: string) {
    return this.jwtService.sign({
      payload,
      type: tokenType,
      expiresIn,
    });
  }

  // Verify JWT
  async validateToken(token: string) {
    try {
      const payload = await this.jwtService.verifyAsync(token, {
        secret: this.publicKey,
        algorithms: ['RS256'],
      });

      return payload;
    } catch {
      throw new UnauthorizedException('Invalid token');
    }
  }
}
