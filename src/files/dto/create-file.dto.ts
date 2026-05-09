import { Optional } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';

export class CreateFileDto {
  @ApiProperty({
    description: 'Original File name',
    required: true,
    type: String,
  })
  originalfilename: string;

  @ApiProperty({
    description: 'File name',
    required: true,
    type: String,
  })
  filename: string;

  @ApiProperty({
    description: 'File type',
    required: true,
    type: String,
  })
  filetype: string;

  @ApiProperty({
    description: 'File Size',
    required: true,
    type: Number,
  })
  filesize: number;

  @ApiProperty({
    description: 'File type',
    required: true,
    type: String,
  })
  filepath: string;
}

export class GetFileDto {
  @ApiProperty({
    description: 'Page size',
    required: false,
    type: Number,
  })
  @Optional()
  page_size?: number = 10;

  @ApiProperty({
    description: 'File name',
    required: true,
    type: String,
  })
  @Optional()
  page_number?: number = 0;
}
