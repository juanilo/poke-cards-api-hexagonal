import { BattleResult } from '../entities/battle-result.entity';
import { PokemonCard } from '../entities/pokemon-card.entity';
import { AbilityType } from '../value-objects/ability.vo';
import { Attack } from '../value-objects/attack.vo';

export class BattleDomainService {
  /**
   * Computes the battle result between an attacker card's attack and a target card.
   * - If any ability of the attack matches the target's weakness type, damage is multiplied by the target's weakness value.
   * - If any ability of the attack matches the target's resistance type, damage is reduced by the target's resistance value.
   * - The attack succeeds (KO) when the target's remaining HP is <= 0.
   */
  public executeBattle(attackerCard: PokemonCard, attack: Attack, targetCard: PokemonCard): BattleResult {
    const attackAbilities = new Set<AbilityType>(attack.abilities.map((ability) => ability.type));

    const hasWeaknessMatch = Boolean(targetCard.weakness?.type && attackAbilities.has(targetCard.weakness.type));
    const damageMultiplier = hasWeaknessMatch ? (targetCard.weakness?.value ?? 1) : 1;

    const hasResistanceMatch = Boolean(targetCard.resistance?.type && attackAbilities.has(targetCard.resistance.type));
    const resistanceReduction = hasResistanceMatch ? (targetCard.resistance?.value ?? 0) : 0;

    const modifiedDamage = attack.damage * damageMultiplier - resistanceReduction;

    return new BattleResult({
      card: attackerCard.name,
      attackTo: `${targetCard.name} (${targetCard.hp} HP)`,
      originalAttack: attack.damage,
      attackModified: modifiedDamage,
      succeed: targetCard.hp - modifiedDamage <= 0,
    });
  }
}
