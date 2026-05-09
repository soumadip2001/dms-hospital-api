import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Request,
  Query,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDto } from './dto/create-auth.dto';
import { UpdateAuthDto } from './dto/update-auth.dto';
import { IsPublic } from '../decorator/ispublic.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @IsPublic()
  @Post('register')
  create(@Body() authDto: AuthDto, @Request() req: any) {
    return this.authService.registerUser(authDto, req);
  }

  @IsPublic()
  @Post('login')
  login(@Body() authDto: AuthDto, @Request() req: any) {
    return this.authService.loginInfo(authDto, req);
  }


  @IsPublic()
  @Get()
  findAll(@Query('token') t: string) {
    return this.authService.findAll(t);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.authService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAuthDto: UpdateAuthDto) {
    return this.authService.update(+id, updateAuthDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.authService.remove(+id);
  }
}
