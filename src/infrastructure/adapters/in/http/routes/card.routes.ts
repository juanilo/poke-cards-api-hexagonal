import { RequestHandler, Router } from 'express';
import { CardController } from '../controllers/card.controller';
import { validateRequestBody, validateRequestIdParam } from '../middlewares/request-validator.middleware';
import { schemaValidation } from '../middlewares/schema-validator.middleware';
import { PokemonCardCreateSchema, PokemonCardUpdateSchema } from '../schemas/card.zod-schema';

export const createCardRouter = (cardController: CardController, authMiddleware: RequestHandler): Router => {
  const router = Router();

  router.get('/cards', authMiddleware, cardController.getCards);
  router.get('/cards/names', authMiddleware, cardController.getAllNames);
  router.get('/cards/:id', authMiddleware, validateRequestIdParam, cardController.getCardById);
  router.post(
    '/cards',
    authMiddleware,
    validateRequestBody,
    schemaValidation(PokemonCardCreateSchema),
    cardController.postCard,
  );
  router.put(
    '/cards/:id',
    authMiddleware,
    validateRequestIdParam,
    schemaValidation(PokemonCardUpdateSchema),
    cardController.putCard,
  );
  router.delete('/cards/:id', authMiddleware, validateRequestIdParam, cardController.deleteCard);
  router.post(
    '/cards/:id/attack',
    authMiddleware,
    validateRequestIdParam,
    validateRequestBody,
    cardController.getFightResult,
  );
  router.get('/cards/:id/weaknesses', authMiddleware, validateRequestIdParam, cardController.getWeaknesses);
  router.get('/cards/:id/resistances', authMiddleware, validateRequestIdParam, cardController.getResistances);

  return router;
};
