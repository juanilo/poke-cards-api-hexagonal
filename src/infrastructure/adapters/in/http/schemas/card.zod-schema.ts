import { z } from 'zod';
import { AbilityType } from '../../../../../domain/value-objects/ability.vo';
import { PokemonType } from '../../../../../domain/value-objects/pokemon-type.vo';
import { RarityType } from '../../../../../domain/value-objects/rarity.vo';

const abilityTypeSchema = z.nativeEnum(AbilityType);
const pokemonTypeSchema = z.nativeEnum(PokemonType);
const rarityTypeSchema = z.nativeEnum(RarityType);

const abilitySchema = z.object({
  type: abilityTypeSchema,
  value: z.number(),
});

const attackSchema = z.object({
  id: z.union([z.string(), z.number()]).optional(),
  name: z.string(),
  damage: z.number(),
  abilities: z.array(abilitySchema),
});

export const PokemonCardCreateSchema = z.object({
  name: z.string(),
  type: pokemonTypeSchema,
  image_url: z.string().url(),
  hp: z.number().int().positive(),
  attacks: z.array(attackSchema),
  rarity: rarityTypeSchema,
  resistance: abilitySchema,
  weakness: abilitySchema,
});

export const PokemonCardUpdateSchema = z.object({
  name: z.string().optional(),
  type: pokemonTypeSchema.optional(),
  image_url: z.string().url().optional(),
  hp: z.number().int().min(0).optional(),
  attacks: z.array(attackSchema).optional(),
  rarity: rarityTypeSchema.optional(),
  resistance: abilitySchema.optional(),
  weakness: abilitySchema.optional(),
});

export type PokemonCardCreateBody = z.infer<typeof PokemonCardCreateSchema>;
export type PokemonCardUpdateBody = z.infer<typeof PokemonCardUpdateSchema>;
