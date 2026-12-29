import { DomainError } from './domain.error';

export class AuthenticationError extends DomainError {
  constructor(message = 'Unauthorized') {
    super(message, 'AUTHENTICATION_ERROR');
  }
}
