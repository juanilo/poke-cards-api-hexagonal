import { PokemonCard } from '../../../domain/entities/pokemon-card.entity';
import { AbilityType } from '../../../domain/value-objects/ability.vo';
import { CardFilterDTO, CardSummaryDTO, PaginatedCardsDTO } from '../../dtos/card-filter.dto';
import { CreateCardDTO } from '../../dtos/create-card.dto';
import { UpdateCardDTO } from '../../dtos/update-card.dto';

export interface CardRepositoryPort {
  findAll(limit: number, page: number, filter: CardFilterDTO): Promise<PaginatedCardsDTO>;
  findById(id: string): Promise<PokemonCard | null>;
  findAllNames(): Promise<CardSummaryDTO[]>;
  findByAttackAbility(abilityType: AbilityType): Promise<PokemonCard[]>;
  create(card: CreateCardDTO): Promise<void>;
  update(id: string, card: UpdateCardDTO): Promise<boolean>;
  delete(id: string): Promise<boolean>;
}
