import { DomainError } from './domain.error';

export class CardNotFoundError extends DomainError {
  constructor(message = 'Card not found') {
    super(message, 'CARD_NOT_FOUND');
  }
}
