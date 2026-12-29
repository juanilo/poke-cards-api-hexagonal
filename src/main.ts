import { env } from './infrastructure/config/env';
import { createContainer } from './infrastructure/di/container';

const { app } = createContainer();

app.listen(env.port, () => {
  console.log(`Card API (Hexagonal) service is running on port ${env.port}...`);
});
