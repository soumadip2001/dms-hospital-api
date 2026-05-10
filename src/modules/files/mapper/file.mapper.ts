/**
 * Maps CreateFileDto (API layer) to File Entity (DB layer)
 */

import { CreateFileDto } from '../dto/create-file.dto';
import { File } from '../entities/file.entity';

export function mapCreateFileDtoToEntity(dto: CreateFileDto): Partial<File> {
  return {
    original_name: dto.originalfilename,
    filename: dto.filename,
    mime_type: dto.filetype,
    size: dto.filesize,
    path: dto.filepath,
  };
}

/**
 * Maps File Entity (DB format) → API Response format
 * Hides DB column names from clients
 */
export function mapFileEntityToResponse(entity: any) {
  return {
    id: entity.id,
    originalfilename: entity.original_name,
    filename: entity.filename,
    filetype: entity.mime_type,
    filesize: Number(entity.size),
    filepath: entity.path,
  };
}
