import { createApp } from './app.js';
import { getConfig } from './config/env.js';
import { connectMongoDB } from './config/mongodb.js';
import { createPostgresPool, verifyPostgresConnection } from './config/postgres.js';

async function startServer() {
  const config = getConfig();
  const postgresPool = createPostgresPool(config.databaseUrl);

  try {
    await connectMongoDB(config.mongodbUri);
    await verifyPostgresConnection(postgresPool);

    createApp({ ...config, pool: postgresPool }).listen(config.port, () => {
      console.info(`API listening on port ${config.port}.`);
    });
  } catch (error) {
    await postgresPool.end();
    console.error(`Unable to start API: ${error.message}`);
    process.exitCode = 1;
  }
}

startServer();
