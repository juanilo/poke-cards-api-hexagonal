import { TokenPayload } from '../../dtos/auth.dto';

export interface TokenServicePort {
  sign(payload: TokenPayload): string;
  verify(token: string): TokenPayload;
}
