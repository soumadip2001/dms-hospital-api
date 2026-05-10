import { Injectable, Logger } from '@nestjs/common';
import { CreateFileDto } from './dto/create-file.dto';
import { UpdateFileDto } from './dto/update-file.dto';
import {
  CompleteMultipartUploadCommand,
  CreateMultipartUploadCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
  UploadPartCommand,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { randomUUID } from 'crypto';
import { CreateFile } from './interface/file.interface';
import { FilesRepository } from './files.repository';
import {
  mapCreateFileDtoToEntity,
  mapFileEntityToResponse,
} from './mapper/file.mapper';

@Injectable()
export class FilesService {
  s3Client: any;
  constructor(private filesRepo: FilesRepository) {
    this.s3Client = new S3Client({
      region: process.env.AWS_REGION,
    });
  }

  create(createFileDto: CreateFileDto) {
    return this.getPresignedUrl(createFileDto.filename, createFileDto.filetype);
  }

  // Bucket: arc-prod-document-uploads
  // Key: uploads/1700000000000-report.pdf

  //Get upload id for uploading specific file
  // Bucket → where the file is stored
  // Key → file path inside bucket
  async startMultiPart(fileName: string, fileType: string) {
    const key = `uploads/${Date.now()}-${fileName}`;
    const command = new CreateMultipartUploadCommand({
      Bucket: 'dms-dev-091',
      Key: key,
      ContentType: fileType,
    });
    const res = await this.s3Client.send(command);
    return { uploadId: res.UploadId, key };
  }

  // get chunk url
  // 2. Generate a presigned url
  async getPresignedUrl(filename: string, filetype: string) {
    const key = `/profile/${randomUUID()}-${filename}`;
    const command = new PutObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET,
      Key: key,
      ContentType: filetype,
    });
    const signedurl = await getSignedUrl(this.s3Client, command, {
      expiresIn: 7200,
    });
    return signedurl;
  }

  async getAllChunkInfo(
    filename: string,
    filetype: string,
    totalparts: number,
  ) {
    const { uploadId, key } = await this.startMultiPart(filename, filetype);
    // 2. Generate URLs for ALL parts (or a large batch)
    const urlPromises: Promise<string>[] = [];
    for (let i = 1; i <= 1; i++) {
      // urlPromises.push(this.getChunkUrl(key, uploadId, i));
    }
    const urls = await Promise.all(urlPromises);
    return { uploadId, key, urls };
  }
  //file size in bytes
  getTotalNumberOfChunk(filesize: number) {
    const size = 1024 * 1024;
    return filesize / size;
  }

  async getFileUrl(key: string | null = null) {
    const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET,
      Key: 'uploads/1768793292686-Shreya_CV',
    });
    // This link will work for 1 hour
    return await getSignedUrl(this.s3Client, command, { expiresIn: 3600 });
  }
  findAll() {
    return `This action returns all files`;
  }
  async completeMultiPart(
    key: string,
    uploadId: string,
    parts: { ETag: string; PartNumber: number }[],
  ) {
    const command = new CompleteMultipartUploadCommand({
      Bucket: 'dms-dev-091',
      Key: key,
      UploadId: uploadId,
      MultipartUpload: {
        Parts: parts.sort((a, b) => a.PartNumber - b.PartNumber),
      },
    });
    return await this.s3Client.send(command);
  }

  findOne(id: number) {
    return `This action returns a #${id} file`;
  }

  //Getfileslist
  getAllfiles(id: string | null) {
    return;
  }

  remove(id: number) {
    return `This action removes a #${id} file`;
  }

  async createDocument(body: CreateFile, user: any) {
    try {
      const mappedfile = mapCreateFileDtoToEntity(body);
      const documentInfo = await this.filesRepo.insertFileInfo({
        ...mappedfile,
        user_id: user?.id,
      });
      return documentInfo;
    } catch (err: any) {
      Logger.error('error from createDocument --', err.stack);
      throw err;
    }
  }
}
