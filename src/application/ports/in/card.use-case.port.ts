import { BattleResult } from '../../../domain/entities/battle-result.entity';
import { PokemonCard } from '../../../domain/entities/pokemon-card.entity';
import { BattleInputDTO } from '../../dtos/battle.dto';
import { CardSummaryDTO, ListCardsInputDTO, PaginatedCardsDTO } from '../../dtos/card-filter.dto';
import { CreateCardDTO } from '../../dtos/create-card.dto';
import { UpdateCardDTO } from '../../dtos/update-card.dto';

export interface ListCardsUseCasePort {
  execute(input: ListCardsInputDTO): Promise<PaginatedCardsDTO>;
}

export interface ListCardNamesUseCasePort {
  execute(): Promise<CardSummaryDTO[]>;
}

export interface GetCardByIdUseCasePort {
  execute(id: string): Promise<PokemonCard>;
}

export interface CreateCardUseCasePort {
  execute(input: CreateCardDTO): Promise<void>;
}

export interface UpdateCardUseCasePort {
  execute(id: string, input: UpdateCardDTO): Promise<void>;
}

export interface DeleteCardUseCasePort {
  execute(id: string): Promise<void>;
}

export interface BattleCardsUseCasePort {
  execute(input: BattleInputDTO): Promise<BattleResult>;
}

export interface GetCardWeaknessesUseCasePort {
  execute(id: string): Promise<PokemonCard[]>;
}

export interface GetCardResistancesUseCasePort {
  execute(id: string): Promise<PokemonCard[]>;
}
