import { CardSummaryDTO } from '../../dtos/card-filter.dto';
import { ListCardNamesUseCasePort } from '../../ports/in/card.use-case.port';
import { CardRepositoryPort } from '../../ports/out/card.repository.port';

export class ListCardNamesUseCase implements ListCardNamesUseCasePort {
  constructor(private readonly cardRepository: CardRepositoryPort) {}

  public async execute(): Promise<CardSummaryDTO[]> {
    return this.cardRepository.findAllNames();
  }
}
