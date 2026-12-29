export enum AbilityType {
  Water = 'Water',
  Fire = 'Fire',
  Grass = 'Grass',
  Electric = 'Electric',
  Ice = 'Ice',
  Poison = 'Poison',
  Ground = 'Ground',
  Flying = 'Flying',
  Psychic = 'Psychic',
  Bug = 'Bug',
  Rock = 'Rock',
  Steel = 'Steel',
  Dragon = 'Dragon',
  Dark = 'Dark',
  Fairy = 'Fairy',
}

export interface Ability {
  readonly type: AbilityType;
  readonly value: number;
}
