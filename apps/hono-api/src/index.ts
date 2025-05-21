import { serve } from '@hono/node-server';
import { init as sentryInit } from '@sentry/node';
import app from './app';
import { backupDatabase, migrateDatabase } from './database/migrate';
import environment from './environment';

export type * from '#/database/schema';
export * from '#/lib/consts';
export type * from '#/lib/types';
export { type AppType } from './app';

if (environment.NODE_ENV === 'production') {
  // TODO: Only do backup if new version?
  backupDatabase();
  migrateDatabase();

  sentryInit({
    dsn: environment.SENTRY_DSN,
  });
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
