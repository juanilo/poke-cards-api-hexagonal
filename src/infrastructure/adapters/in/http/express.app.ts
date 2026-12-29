import cors from 'cors';
import express, { Express, RequestHandler } from 'express';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import { AuthController } from './controllers/auth.controller';
import { CardController } from './controllers/card.controller';
import { buildSwaggerDocument } from './docs/swagger.config';
import { errorHandlerMiddleware } from './middlewares/error-handler.middleware';
import { createAuthRouter } from './routes/auth.routes';
import { createCardRouter } from './routes/card.routes';

export interface ExpressAppDependencies {
  authController: AuthController;
  cardController: CardController;
  authMiddleware: RequestHandler;
}

export const createExpressApp = ({ authController, cardController, authMiddleware }: ExpressAppDependencies): Express => {
  const app = express();
  const swaggerDocument = buildSwaggerDocument();

  // Global middlewares
  app.use(express.json());
  app.use(express.urlencoded({ extended: false }));
  app.use(cors());
  app.use(morgan('dev'));

  // Routes
  app.use('/api/v1/cards/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
  app.use('/api/v1', createAuthRouter(authController));
  app.use('/api/v1', createCardRouter(cardController, authMiddleware));

  // Centralized error handler (maps domain errors -> HTTP status codes)
  app.use(errorHandlerMiddleware);

  return app;
};
