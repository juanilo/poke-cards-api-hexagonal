import { Express } from 'express';
import { Pool } from 'pg';
import { LoginUseCase } from '../../application/use-cases/auth/login.use-case';
import { BattleCardsUseCase } from '../../application/use-cases/cards/battle-cards.use-case';
import { CreateCardUseCase } from '../../application/use-cases/cards/create-card.use-case';
import { DeleteCardUseCase } from '../../application/use-cases/cards/delete-card.use-case';
import { GetCardByIdUseCase } from '../../application/use-cases/cards/get-card-by-id.use-case';
import { GetCardResistancesUseCase } from '../../application/use-cases/cards/get-card-resistances.use-case';
import { GetCardWeaknessesUseCase } from '../../application/use-cases/cards/get-card-weaknesses.use-case';
import { ListCardNamesUseCase } from '../../application/use-cases/cards/list-card-names.use-case';
import { ListCardsUseCase } from '../../application/use-cases/cards/list-cards.use-case';
import { UpdateCardUseCase } from '../../application/use-cases/cards/update-card.use-case';
import { BattleDomainService } from '../../domain/services/battle.domain-service';
import { AuthController } from '../adapters/in/http/controllers/auth.controller';
import { CardController } from '../adapters/in/http/controllers/card.controller';
import { createExpressApp } from '../adapters/in/http/express.app';
import { createAuthMiddleware } from '../adapters/in/http/middlewares/auth.middleware';
import { createPostgresPool } from '../adapters/out/persistence/postgres/connection';
import { PostgresCardRepository } from '../adapters/out/persistence/postgres/postgres-card.repository';
import { JwtTokenService } from '../adapters/out/security/jwt-token.service';
import { env } from '../config/env';

export interface AppContainer {
  app: Express;
  dbPool: Pool;
}

/**
 * Composition Root:
 * Wires Driven (outbound) adapters -> Domain Services -> Application Use Cases -> Driving (inbound) adapters.
 */
export const createContainer = (): AppContainer => {
  // 1. Outbound (Driven) Adapters
  const dbPool = createPostgresPool();
  const cardRepository = new PostgresCardRepository(dbPool);
  const tokenService = new JwtTokenService(env.jwtSecret);

  // 2. Domain Services
  const battleDomainService = new BattleDomainService();

  // 3. Application Use Cases (implement Inbound Ports)
  const loginUseCase = new LoginUseCase(tokenService);
  const listCardsUseCase = new ListCardsUseCase(cardRepository);
  const listCardNamesUseCase = new ListCardNamesUseCase(cardRepository);
  const getCardByIdUseCase = new GetCardByIdUseCase(cardRepository);
  const createCardUseCase = new CreateCardUseCase(cardRepository);
  const updateCardUseCase = new UpdateCardUseCase(cardRepository);
  const deleteCardUseCase = new DeleteCardUseCase(cardRepository);
  const battleCardsUseCase = new BattleCardsUseCase(cardRepository, battleDomainService);
  const getCardWeaknessesUseCase = new GetCardWeaknessesUseCase(cardRepository);
  const getCardResistancesUseCase = new GetCardResistancesUseCase(cardRepository);

  // 4. Inbound (Driving) Adapters (Express HTTP)
  const authMiddleware = createAuthMiddleware(tokenService);
  const authController = new AuthController(loginUseCase);
  const cardController = new CardController({
    listCardsUseCase,
    listCardNamesUseCase,
    getCardByIdUseCase,
    createCardUseCase,
    updateCardUseCase,
    deleteCardUseCase,
    battleCardsUseCase,
    getCardWeaknessesUseCase,
    getCardResistancesUseCase,
  });

  const app = createExpressApp({
    authController,
    cardController,
    authMiddleware,
  });

  return { app, dbPool };
};
