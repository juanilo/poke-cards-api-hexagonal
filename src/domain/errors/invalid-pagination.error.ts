import { DomainError } from './domain.error';

export class InvalidPaginationError extends DomainError {
  constructor(message: string) {
    super(message, 'INVALID_PAGINATION');
  }
}
