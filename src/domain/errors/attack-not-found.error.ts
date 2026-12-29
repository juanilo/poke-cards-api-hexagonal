import { DomainError } from './domain.error';

export class AttackNotFoundError extends DomainError {
  constructor(message = 'Attack not found') {
    super(message, 'ATTACK_NOT_FOUND');
  }
}
