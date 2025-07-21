import { serve } from '@hono/node-server';
import { init as sentryInit } from '@sentry/node';
import packageJSON from '../package.json' with { type: 'json' };
import app from './app';
import { backupDatabase, migrateDatabase } from './database/migrate';
import environment from './environment';
import { makeDataFolderIfNotExists, writeVersionFile } from './lib/data-management';
import { logEnvironment, logger } from './lib/logger';

export type * from '#/database/schema';
export * from '#/lib/consts';
export type * from '#/lib/types';
export { type AppType } from './app';

async function prepareProduction() {
  logEnvironment();
  makeDataFolderIfNotExists();
  const newerVersion = writeVersionFile();
  if (newerVersion) {
    logger.info('Newer version detected. Running backup and migration...');
    await backupDatabase();
    await migrateDatabase();
  }

  sentryInit({
    dsn: environment.SENTRY_DSN,
    environment: 'production',
    release: packageJSON.version,
  });
}

async function run() {
  logger.info(`Starting ${packageJSON.name} v${packageJSON.version}`);

  if (environment.NODE_ENV === 'production') {
    await prepareProduction();
  }

  serve(
    {
      fetch: app.fetch,
      port: environment.PORT,
    },
    (info) => {
      logger.info(
        `Server is running on http://localhost:${info.port}`,
      );
    },
  );
}

run();
