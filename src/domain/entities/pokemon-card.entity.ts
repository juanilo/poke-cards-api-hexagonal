import { Ability } from '../value-objects/ability.vo';
import { Attack } from '../value-objects/attack.vo';
import { PokemonType } from '../value-objects/pokemon-type.vo';
import { RarityType } from '../value-objects/rarity.vo';

export interface PokemonCardProps {
  id: string;
  name: string;
  type: PokemonType;
  imageUrl: string;
  hp: number;
  attacks: Attack[];
  rarity: RarityType;
  resistance?: Partial<Ability>;
  weakness?: Partial<Ability>;
}

export class PokemonCard {
  public readonly id: string;
  public readonly name: string;
  public readonly type: PokemonType;
  public readonly imageUrl: string;
  public readonly hp: number;
  public readonly attacks: ReadonlyArray<Attack>;
  public readonly rarity: RarityType;
  public readonly resistance?: Partial<Ability>;
  public readonly weakness?: Partial<Ability>;

  constructor(props: PokemonCardProps) {
    this.id = props.id;
    this.name = props.name;
    this.type = props.type;
    this.imageUrl = props.imageUrl;
    this.hp = props.hp;
    this.attacks = props.attacks;
    this.rarity = props.rarity;
    this.resistance = props.resistance;
    this.weakness = props.weakness;
  }

  public findAttackById(attackId: string | number): Attack | undefined {
    return this.attacks.find((attack) => String(attack.id) === String(attackId));
  }

  public hasResistanceType(): boolean {
    return Boolean(this.resistance?.type);
  }

  public hasWeaknessType(): boolean {
    return Boolean(this.weakness?.type);
  }
}
