import { ApiProperty } from '@nestjs/swagger';

export class AuthDto {
  @ApiProperty({
    description: 'Users email',
    type: String,
    example: 'test@yopmail.com',
    required: true,
  })
  email: string;

  @ApiProperty({
    description: 'Security code',
    type: String,
    example: 'password',
  })
  password: string;
}
