

import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { mkdirSync } from 'fs';
import { randomInt } from 'crypto';

const uploadDirectory = join(process.cwd(), 'uploads');

mkdirSync(uploadDirectory, { recursive: true });

export const uploadStorage = diskStorage({
  destination: uploadDirectory,

  filename: (req, file, callback) => {
    const extension = extname(file.originalname).toLowerCase();

    const filename = `${Date.now()}-${randomInt(
      100000,
      1000000,
    )}${extension}`;

    callback(null, filename);
  },
});