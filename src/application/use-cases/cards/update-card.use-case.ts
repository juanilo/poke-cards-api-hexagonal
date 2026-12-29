import { CardNotFoundError } from '../../../domain/errors/card-not-found.error';
import { UpdateCardDTO } from '../../dtos/update-card.dto';
import { UpdateCardUseCasePort } from '../../ports/in/card.use-case.port';
import { CardRepositoryPort } from '../../ports/out/card.repository.port';

export class UpdateCardUseCase implements UpdateCardUseCasePort {
  constructor(private readonly cardRepository: CardRepositoryPort) {}

  public async execute(id: string, input: UpdateCardDTO): Promise<void> {
    const updated = await this.cardRepository.update(id, input);

    if (!updated) {
      throw new CardNotFoundError();
    }
  }
}
