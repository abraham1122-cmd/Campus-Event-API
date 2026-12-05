// import { Controller } from '@nestjs/common';

// @Controller('uploads')
// export class UploadsController {}



import {
  Controller,
  Post,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { mkdirSync } from 'fs';
import { randomInt } from 'crypto';

import { JwtAuthGuard } from "../auth/guards/jwt-auth.guards.js";
import { Throttle } from '@nestjs/throttler';

// Ensure uploads directory exists
const uploadDirectory = './uploads';

mkdirSync(uploadDirectory, { recursive: true });

@Controller('uploads')
@UseGuards(JwtAuthGuard)
export class UploadsController {



  @Throttle({
    default: {
      limit: 10,
      ttl: 60000,
    }
  })
  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      limits: {
        fileSize: 5 * 1024 * 1024, // 5 MB
        files: 1,
      },

      fileFilter: (req, file, callback) => {
        const allowedTypes = [
          'image/jpeg',
          'image/png',
          'application/pdf',
        ];

        if (!allowedTypes.includes(file.mimetype)) {
          return callback(
            new BadRequestException(
              'Only JPEG, PNG, and PDF files are allowed',
            ),
            false,
          );
        }

        callback(null, true);
      },

      storage: diskStorage({
        destination: uploadDirectory,

        filename: (req, file, callback) => {
          const extension = extname(file.originalname).toLowerCase();

          const filename = `${Date.now()}-${randomInt(100000, 1000000)}${extension}`;

          callback(null, filename);
        },
      }),
    }),
  )
  uploadFile(@UploadedFile() file: Express.Multer.File) {
    if (!file) {
      throw new BadRequestException('File is required');
    }

    return {
      message: 'File uploaded successfully',
      filename: file.filename,
      size: file.size,
      mimetype: file.mimetype,
    };
  }
}
