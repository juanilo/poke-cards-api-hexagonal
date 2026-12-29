import { BattleResult } from '../../../domain/entities/battle-result.entity';
import { AttackNotFoundError } from '../../../domain/errors/attack-not-found.error';
import { CardNotFoundError } from '../../../domain/errors/card-not-found.error';
import { BattleDomainService } from '../../../domain/services/battle.domain-service';
import { BattleInputDTO } from '../../dtos/battle.dto';
import { BattleCardsUseCasePort } from '../../ports/in/card.use-case.port';
import { CardRepositoryPort } from '../../ports/out/card.repository.port';

export class BattleCardsUseCase implements BattleCardsUseCasePort {
  constructor(
    private readonly cardRepository: CardRepositoryPort,
    private readonly battleDomainService: BattleDomainService,
  ) {}

  public async execute(input: BattleInputDTO): Promise<BattleResult> {
    const [attackerCard, targetCard] = await Promise.all([
      this.cardRepository.findById(input.attackerId),
      this.cardRepository.findById(input.targetId),
    ]);

    if (!attackerCard || !targetCard) {
      throw new CardNotFoundError('Attacker/Target card not found');
    }

    const attack = attackerCard.findAttackById(input.attackId);

    if (!attack) {
      throw new AttackNotFoundError();
    }

    return this.battleDomainService.executeBattle(attackerCard, attack, targetCard);
  }
}
