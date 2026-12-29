import { Ability } from './ability.vo';

export interface Attack {
  readonly id?: string | number;
  readonly name: string;
  readonly damage: number;
  readonly abilities: ReadonlyArray<Ability>;
}
