import { TokenPayload } from '../../../../../application/dtos/auth.dto';

declare module 'express-serve-static-core' {
  interface Request {
    user?: TokenPayload;
  }
}
