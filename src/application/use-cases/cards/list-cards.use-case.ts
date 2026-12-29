import { InvalidPaginationError } from '../../../domain/errors/invalid-pagination.error';
import { ListCardsInputDTO, PaginatedCardsDTO } from '../../dtos/card-filter.dto';
import { ListCardsUseCasePort } from '../../ports/in/card.use-case.port';
import { CardRepositoryPort } from '../../ports/out/card.repository.port';

const DEFAULT_LIMIT = 99;
const DEFAULT_PAGE = 1;

export class ListCardsUseCase implements ListCardsUseCasePort {
  constructor(private readonly cardRepository: CardRepositoryPort) {}

  public async execute(input: ListCardsInputDTO): Promise<PaginatedCardsDTO> {
    if (input.limit !== undefined && input.limit < 1) {
      throw new InvalidPaginationError('Limit must be positive.');
    }

    if (input.page !== undefined && input.page < 1) {
      throw new InvalidPaginationError('Page must be positive.');
    }

    const limit = input.limit ?? DEFAULT_LIMIT;
    const page = input.page ?? DEFAULT_PAGE;

    return this.cardRepository.findAll(limit, page, input.filter);
  }
}
