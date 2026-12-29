import { PokemonCard } from '../../../domain/entities/pokemon-card.entity';
import { CardNotFoundError } from '../../../domain/errors/card-not-found.error';
import { GetCardWeaknessesUseCasePort } from '../../ports/in/card.use-case.port';
import { CardRepositoryPort } from '../../ports/out/card.repository.port';

export class GetCardWeaknessesUseCase implements GetCardWeaknessesUseCasePort {
  constructor(private readonly cardRepository: CardRepositoryPort) {}

  public async execute(id: string): Promise<PokemonCard[]> {
    const card = await this.cardRepository.findById(id);

    if (!card) {
      throw new CardNotFoundError();
    }

    if (!card.hasWeaknessType() || !card.weakness?.type) {
      return [];
    }

    return this.cardRepository.findByAttackAbility(card.weakness.type);
  }
}
