import { NextFunction, Request, RequestHandler, Response } from 'express';
import { TokenServicePort } from '../../../../../application/ports/out/token-service.port';

export const createAuthMiddleware = (tokenService: TokenServicePort): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    try {
      req.user = tokenService.verify(token);
      next();
    } catch {
      return res.status(403).json({ message: 'Access denied' });
    }
  };
};
