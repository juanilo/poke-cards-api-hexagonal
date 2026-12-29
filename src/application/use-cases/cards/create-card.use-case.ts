import { CreateCardDTO } from '../../dtos/create-card.dto';
import { CreateCardUseCasePort } from '../../ports/in/card.use-case.port';
import { CardRepositoryPort } from '../../ports/out/card.repository.port';

export class CreateCardUseCase implements CreateCardUseCasePort {
  constructor(private readonly cardRepository: CardRepositoryPort) {}

  public async execute(input: CreateCardDTO): Promise<void> {
    await this.cardRepository.create(input);
  }
}
