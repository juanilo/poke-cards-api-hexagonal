import { CardNotFoundError } from '../../../domain/errors/card-not-found.error';
import { DeleteCardUseCasePort } from '../../ports/in/card.use-case.port';
import { CardRepositoryPort } from '../../ports/out/card.repository.port';

export class DeleteCardUseCase implements DeleteCardUseCasePort {
  constructor(private readonly cardRepository: CardRepositoryPort) {}

  public async execute(id: string): Promise<void> {
    const deleted = await this.cardRepository.delete(id);

    if (!deleted) {
      throw new CardNotFoundError();
    }
  }
}
