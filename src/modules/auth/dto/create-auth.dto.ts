import { ApiProperty } from '@nestjs/swagger';
import { userRoles } from '../../../config/config.enum';

export class AuthDto {
  @ApiProperty({
    description: 'Users email',
    type: String,
    example: 'test@yopmail.com',
    required: true,
  })
  email!: string;

  @ApiProperty({
    description: 'Security code',
    type: String,
    example: 'password',
  })
  password!: string;
}

export class AuthRegisterDto extends AuthDto {
  @ApiProperty({
    description: '',
    enum: userRoles,
    required: false,
  })
  role?: string = userRoles.patient;
}
