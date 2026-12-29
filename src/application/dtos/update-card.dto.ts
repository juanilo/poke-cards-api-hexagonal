import { Ability } from '../../domain/value-objects/ability.vo';
import { Attack } from '../../domain/value-objects/attack.vo';
import { PokemonType } from '../../domain/value-objects/pokemon-type.vo';
import { RarityType } from '../../domain/value-objects/rarity.vo';

export interface UpdateCardDTO {
  name?: string;
  type?: PokemonType;
  imageUrl?: string;
  hp?: number;
  attacks?: Attack[];
  rarity?: RarityType;
  resistance?: Ability;
  weakness?: Ability;
}
