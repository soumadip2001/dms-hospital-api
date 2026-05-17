import { ApiProperty } from '@nestjs/swagger';
import {
  IsUUID,
  IsNotEmpty,
  IsDateString,
} from 'class-validator';

export class CreateAppointmentDto {
  @ApiProperty({
    description: 'Organization UUID',
    example: '660e8400-e29b-41d4-a716-446655440111',
  })
  @IsUUID()
  @IsNotEmpty()
  orgid!: string;

  @ApiProperty({
    description: 'Appointment scheduled timestamp',
    example: '2026-05-18T10:30:00.000Z',
  })
  @IsDateString()
  @IsNotEmpty()
  scheduled_at!: string;
}