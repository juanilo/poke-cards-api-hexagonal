import path from 'path';
import swaggerJsdoc from 'swagger-jsdoc';

export const buildSwaggerDocument = () => {
  return swaggerJsdoc({
    definition: {
      openapi: '3.0.0',
      info: {
        title: 'Pokemon Cards API (Hexagonal / Clean Architecture)',
        version: '1.0.0',
        description: 'Express API implementation of Pokemon Cards using Clean & Hexagonal Architecture',
      },
    },
    apis: [path.resolve(process.cwd(), 'src/infrastructure/adapters/in/http/docs/*.yml')],
  });
};
