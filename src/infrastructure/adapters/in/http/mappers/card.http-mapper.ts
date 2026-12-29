import { CardSummaryDTO } from '../../../../../application/dtos/card-filter.dto';
import { CreateCardDTO } from '../../../../../application/dtos/create-card.dto';
import { UpdateCardDTO } from '../../../../../application/dtos/update-card.dto';
import { BattleResult } from '../../../../../domain/entities/battle-result.entity';
import { PokemonCard } from '../../../../../domain/entities/pokemon-card.entity';
import { PokemonCardCreateBody, PokemonCardUpdateBody } from '../schemas/card.zod-schema';

export class CardHttpMapper {
  public static toCreateDTO(body: PokemonCardCreateBody): CreateCardDTO {
    return {
      name: body.name,
      type: body.type,
      imageUrl: body.image_url,
      hp: body.hp,
      attacks: body.attacks,
      rarity: body.rarity,
      resistance: body.resistance,
      weakness: body.weakness,
    };
  }

  public static toUpdateDTO(body: PokemonCardUpdateBody): UpdateCardDTO {
    return {
      name: body.name,
      type: body.type,
      imageUrl: body.image_url,
      hp: body.hp,
      attacks: body.attacks,
      rarity: body.rarity,
      resistance: body.resistance,
      weakness: body.weakness,
    };
  }

  public static toCardResponse(card: PokemonCard) {
    return {
      id: card.id,
      name: card.name,
      type: card.type,
      image_url: card.imageUrl,
      hp: card.hp,
      attacks: card.attacks,
      rarity: card.rarity,
      resistance: card.resistance,
      weakness: card.weakness,
    };
  }

  public static toSummaryResponse(summary: CardSummaryDTO) {
    return {
      id: summary.id,
      name: summary.name,
      image_url: summary.imageUrl,
    };
  }

  public static toBattleResponse(result: BattleResult) {
    return {
      card: result.card,
      attackTo: result.attackTo,
      originalAttack: result.originalAttack,
      attackModified: result.attackModified,
      succeed: result.succeed,
    };
  }
}
