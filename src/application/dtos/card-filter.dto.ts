import { PokemonCard } from '../../domain/entities/pokemon-card.entity';

export interface CardFilterDTO {
  name?: string;
  ability?: string;
  type?: string;
}

export interface ListCardsInputDTO {
  limit?: number;
  page?: number;
  filter: CardFilterDTO;
}

export interface PaginatedCardsDTO {
  cards: PokemonCard[];
  totalCards: number;
}

export interface CardSummaryDTO {
  id: string;
  name: string;
  imageUrl: string;
}
