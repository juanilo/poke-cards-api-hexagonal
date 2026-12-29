import { NextFunction, Request, Response } from 'express';
import { LoginUseCasePort } from '../../../../../application/ports/in/auth.use-case.port';

export class AuthController {
  constructor(private readonly loginUseCase: LoginUseCasePort) {}

  public login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const username = typeof req.body?.username === 'string' ? req.body.username : '';
      const result = await this.loginUseCase.execute({ username });
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };
}
