import jwt, { JwtPayload } from 'jsonwebtoken';
import { TokenPayload } from '../../../../application/dtos/auth.dto';
import { TokenServicePort } from '../../../../application/ports/out/token-service.port';
import { AuthenticationError } from '../../../../domain/errors/authentication.error';

export class JwtTokenService implements TokenServicePort {
  constructor(private readonly secret: string) {}

  public sign(payload: TokenPayload): string {
    return jwt.sign(payload, this.secret);
  }

  public verify(token: string): TokenPayload {
    try {
      const decoded = jwt.verify(token, this.secret) as JwtPayload;
      return {
        ...decoded,
        name: typeof decoded.name === 'string' ? decoded.name : '',
      };
    } catch {
      throw new AuthenticationError('Access denied');
    }
  }
}
