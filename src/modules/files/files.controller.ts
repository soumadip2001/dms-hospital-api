import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
} from '@nestjs/common';
import { FilesService } from './files.service';
import { CreateFileDto, GetFileDto } from './dto/create-file.dto';
import { UpdateFileDto } from './dto/update-file.dto';
import { AuthGuard } from '../../guard/auth.guard';
import { ApiBearerAuth } from '@nestjs/swagger';
import { CurrentUser } from '../../decorator/user.decorator';
import { mapFileEntityToResponse } from './mapper/file.mapper';

@ApiBearerAuth()
@Controller('document')
@UseGuards(AuthGuard)
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  // Generteprsigned url for profile pic upload
  @Post('presigned-url')
  create(@Body() createFileDto: CreateFileDto) {
    return this.filesService.create(createFileDto);
  }

  @Post('complete-upload')
  findAll(@Body() body) {
    return this.filesService.completeMultiPart(
      body.key,
      body.uploadId,
      body.parts,
    );
  }

  @Get('img-url')
  findOne() {
    return this.filesService.getFileUrl();
  }

  @Post()
  async uploadFiles(@Body() body: CreateFileDto, @CurrentUser() user: any) {
    const documentsaved = await this.filesService.createDocument(body, user);
    return mapFileEntityToResponse(documentsaved);
  }

  /*Get files list -folder specific where at first level i will create a folder with userid and
  unser that we will keep all files folders users specific
   */
  // @Get('all')
  // getFile(@Query() query: GetFileDto) {
  //   return this.filesService.getAllfiles(query);
  // }

  /*
  Add files to default files if folderid not provided 
   */
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.filesService.remove(+id);
  }
}
