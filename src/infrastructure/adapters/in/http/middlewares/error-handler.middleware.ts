import { ErrorRequestHandler } from 'express';
import { AttackNotFoundError } from '../../../../../domain/errors/attack-not-found.error';
import { AuthenticationError } from '../../../../../domain/errors/authentication.error';
import { CardNotFoundError } from '../../../../../domain/errors/card-not-found.error';
import { InvalidPaginationError } from '../../../../../domain/errors/invalid-pagination.error';

export const errorHandlerMiddleware: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof CardNotFoundError) {
    return res.status(404).json({ message: err.message });
  }

  if (err instanceof InvalidPaginationError) {
    return res.status(400).json({ message: err.message });
  }

  if (err instanceof AttackNotFoundError) {
    return res.status(406).json({ message: err.message });
  }

  if (err instanceof AuthenticationError) {
    return res.status(401).json({ message: err.message });
  }

  console.error(err);
  return res.status(500).json({ message: err?.message ?? 'Internal server error' });
};
