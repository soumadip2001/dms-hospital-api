import { Injectable, Inject } from '@nestjs/common';
import { File } from './entities/file.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class FilesRepository {
  constructor(
    @InjectRepository(File)
    private fileRepository: Repository<File>,
  ) {}
  insertFileInfo(fileInfo: any) {
    try {
      const resp = this.fileRepository.create(fileInfo);
      return this.fileRepository.save(resp);
    } catch (err) {
      throw err;
    }
  }
}
