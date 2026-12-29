import { PokemonCard } from '../../../../../domain/entities/pokemon-card.entity';
import { Ability } from '../../../../../domain/value-objects/ability.vo';
import { Attack } from '../../../../../domain/value-objects/attack.vo';
import { PokemonType } from '../../../../../domain/value-objects/pokemon-type.vo';
import { RarityType } from '../../../../../domain/value-objects/rarity.vo';
import { CardSummaryDTO } from '../../../../../application/dtos/card-filter.dto';

export interface CardDbRow {
  id: number | string;
  name: string;
  type: PokemonType;
  image_url: string;
  hp: number;
  attacks: Attack[];
  rarity: RarityType;
  resistance?: Partial<Ability>;
  weakness?: Partial<Ability>;
}

export interface CardSummaryDbRow {
  id: number | string;
  name: string;
  image_url: string;
}

export class CardPersistenceMapper {
  public static toDomain(row: CardDbRow): PokemonCard {
    return new PokemonCard({
      id: String(row.id),
      name: row.name,
      type: row.type,
      imageUrl: row.image_url,
      hp: row.hp,
      attacks: row.attacks ?? [],
      rarity: row.rarity,
      resistance: row.resistance,
      weakness: row.weakness,
    });
  }

  public static toSummary(row: CardSummaryDbRow): CardSummaryDTO {
    return {
      id: String(row.id),
      name: row.name,
      imageUrl: row.image_url,
    };
  }
}
