import { Pool } from 'pg';
import { env } from '../../../../config/env';

export const createPostgresPool = (): Pool => {
  return new Pool({
    user: env.postgres.user,
    host: env.postgres.host,
    password: env.postgres.password,
    database: env.postgres.database,
    port: env.postgres.port,
  });
};
