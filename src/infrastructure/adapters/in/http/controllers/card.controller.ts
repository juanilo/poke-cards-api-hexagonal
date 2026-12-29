import { NextFunction, Request, Response } from 'express';
import { CardFilterDTO } from '../../../../../application/dtos/card-filter.dto';
import {
  BattleCardsUseCasePort,
  CreateCardUseCasePort,
  DeleteCardUseCasePort,
  GetCardByIdUseCasePort,
  GetCardResistancesUseCasePort,
  GetCardWeaknessesUseCasePort,
  ListCardNamesUseCasePort,
  ListCardsUseCasePort,
  UpdateCardUseCasePort,
} from '../../../../../application/ports/in/card.use-case.port';
import { CardHttpMapper } from '../mappers/card.http-mapper';

export interface CardControllerDependencies {
  listCardsUseCase: ListCardsUseCasePort;
  listCardNamesUseCase: ListCardNamesUseCasePort;
  getCardByIdUseCase: GetCardByIdUseCasePort;
  createCardUseCase: CreateCardUseCasePort;
  updateCardUseCase: UpdateCardUseCasePort;
  deleteCardUseCase: DeleteCardUseCasePort;
  battleCardsUseCase: BattleCardsUseCasePort;
  getCardWeaknessesUseCase: GetCardWeaknessesUseCasePort;
  getCardResistancesUseCase: GetCardResistancesUseCasePort;
}

export class CardController {
  constructor(private readonly deps: CardControllerDependencies) {}

  public getCards = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { limit, page, name, ability, type } = req.query;

      const filter: CardFilterDTO = {};
      if (name) filter.name = String(name);
      if (ability) filter.ability = String(ability);
      if (type) filter.type = String(type);

      const result = await this.deps.listCardsUseCase.execute({
        limit: limit !== undefined ? Number(limit) : undefined,
        page: page !== undefined ? Number(page) : undefined,
        filter,
      });

      res.status(200).json({
        cards: result.cards.map(CardHttpMapper.toCardResponse),
        totalCards: result.totalCards,
      });
    } catch (error) {
      next(error);
    }
  };

  public getAllNames = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const names = await this.deps.listCardNamesUseCase.execute();
      res.status(200).json(names.map(CardHttpMapper.toSummaryResponse));
    } catch (error) {
      next(error);
    }
  };

  public getCardById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const card = await this.deps.getCardByIdUseCase.execute(req.params.id);
      res.status(200).json(CardHttpMapper.toCardResponse(card));
    } catch (error) {
      next(error);
    }
  };

  public postCard = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const dto = CardHttpMapper.toCreateDTO(req.body);
      await this.deps.createCardUseCase.execute(dto);
      res.status(201).json({ message: 'Card successfully created' });
    } catch (error) {
      next(error);
    }
  };

  public putCard = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const dto = CardHttpMapper.toUpdateDTO(req.body);
      await this.deps.updateCardUseCase.execute(req.params.id, dto);
      res.status(200).json({ message: 'Card updated successfully' });
    } catch (error) {
      next(error);
    }
  };

  public deleteCard = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      await this.deps.deleteCardUseCase.execute(req.params.id);
      res.status(200).json({ message: 'Card deleted successfully' });
    } catch (error) {
      next(error);
    }
  };

  public getFightResult = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const result = await this.deps.battleCardsUseCase.execute({
        attackerId: req.params.id,
        targetId: String(req.body.targetId),
        attackId: req.body.attackId,
      });
      res.status(200).json(CardHttpMapper.toBattleResponse(result));
    } catch (error) {
      next(error);
    }
  };

  public getWeaknesses = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const cards = await this.deps.getCardWeaknessesUseCase.execute(req.params.id);
      res.status(200).json({ result: cards.map(CardHttpMapper.toCardResponse) });
    } catch (error) {
      next(error);
    }
  };

  public getResistances = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const cards = await this.deps.getCardResistancesUseCase.execute(req.params.id);
      res.status(200).json({ result: cards.map(CardHttpMapper.toCardResponse) });
    } catch (error) {
      next(error);
    }
  };
}
