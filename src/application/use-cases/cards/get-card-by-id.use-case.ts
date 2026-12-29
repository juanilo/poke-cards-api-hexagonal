import { PokemonCard } from '../../../domain/entities/pokemon-card.entity';
import { CardNotFoundError } from '../../../domain/errors/card-not-found.error';
import { GetCardByIdUseCasePort } from '../../ports/in/card.use-case.port';
import { CardRepositoryPort } from '../../ports/out/card.repository.port';

export class GetCardByIdUseCase implements GetCardByIdUseCasePort {
  constructor(private readonly cardRepository: CardRepositoryPort) {}

  public async execute(id: string): Promise<PokemonCard> {
    const card = await this.cardRepository.findById(id);

    if (!card) {
      throw new CardNotFoundError();
    }

    return card;
  }
}
