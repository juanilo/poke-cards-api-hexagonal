import { PokemonCard } from '../../../domain/entities/pokemon-card.entity';
import { CardNotFoundError } from '../../../domain/errors/card-not-found.error';
import { GetCardResistancesUseCasePort } from '../../ports/in/card.use-case.port';
import { CardRepositoryPort } from '../../ports/out/card.repository.port';

export class GetCardResistancesUseCase implements GetCardResistancesUseCasePort {
  constructor(private readonly cardRepository: CardRepositoryPort) {}

  public async execute(id: string): Promise<PokemonCard[]> {
    const card = await this.cardRepository.findById(id);

    if (!card) {
      throw new CardNotFoundError();
    }

    if (!card.hasResistanceType() || !card.resistance?.type) {
      return [];
    }

    return this.cardRepository.findByAttackAbility(card.resistance.type);
  }
}
