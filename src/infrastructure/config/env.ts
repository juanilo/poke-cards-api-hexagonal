import dotenv from 'dotenv';

if (process.env.NODE_ENV !== 'PROD') {
  dotenv.config();
}

export interface EnvConfig {
  nodeEnv: string;
  port: number;
  postgres: {
    user: string;
    password: string;
    host: string;
    database: string;
    port: number;
  };
  jwtSecret: string;
}

export const env: EnvConfig = {
  nodeEnv: process.env.NODE_ENV || 'DEV',
  port: Number(process.env.PORT) || 4000,
  postgres: {
    user: process.env.POSTGRE_USER || '',
    password: process.env.POSTGRE_PASSWORD || '',
    host: process.env.POSTGRE_URL || 'localhost',
    database: process.env.POSTGRE_DB || 'pokecards',
    port: Number(process.env.POSTGRE_PORT) || 5432,
  },
  jwtSecret: process.env.ACCESS_TOKEN_SECRET || '',
};

if (!env.postgres.user || !env.postgres.password) {
  console.warn('[config] DB credentials (POSTGRE_USER / POSTGRE_PASSWORD) are not defined');
}

if (!env.jwtSecret) {
  console.warn('[config] ACCESS_TOKEN_SECRET is not defined');
}
