import { serve } from '@hono/node-server';
import { init as sentryInit } from '@sentry/node';
import app from './app';
import { backupDatabase, migrateDatabase } from './database/migrate';
import environment from './environment';
import { makeDataFolderIfNotExists, writeVersionFile } from './lib/data-management';

export type * from '#/database/schema';
export * from '#/lib/consts';
export type * from '#/lib/types';
export { type AppType } from './app';

async function prepareProduction() {
  makeDataFolderIfNotExists();
  const newerVersion = writeVersionFile();
  if (newerVersion) {
    // eslint-disable-next-line no-console
    console.log('Newer version detected. Running backup and migration...');
    await backupDatabase();
    await migrateDatabase();
  }

  sentryInit({
    dsn: environment.SENTRY_DSN,
  });
}

async function run() {
  if (environment.NODE_ENV === 'production') {
    await prepareProduction();
  }

  serve(
    {
      fetch: app.fetch,
      port: environment.PORT,
    },
    (info) => {
    // eslint-disable-next-line no-console
      console.log(`Server is running on http://localhost:${info.port}`);
    },
  );
}

run();
