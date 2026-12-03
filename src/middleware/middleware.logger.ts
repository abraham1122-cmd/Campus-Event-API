


import {
  Injectable,
  NestMiddleware,
} from '@nestjs/common';
import { randomUUID } from 'crypto';

import {
  Request,
  Response,
  NextFunction,
} from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {

  use(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {

  const requestId = randomUUID();

  (req as any).requestId = requestId;

  res.setHeader('x-request-id', requestId);

  
  
    console.log(
      `${req.method} ${req.url} - ${new Date().toISOString()}`,
    );

    next();
  
  }
}
