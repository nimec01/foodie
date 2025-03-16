import { serve } from '@hono/node-server';
import app from './app';
import { migrateDatabase } from './database/migrate';
import environment from './environment';

export type * from '#/database/schema';
export * from '#/lib/consts';
export type * from '#/lib/types';
export { type AppType } from './app';

if (environment.NODE_ENV === 'production') {
  migrateDatabase();
}

serve(
  {
    fetch: app.fetch,
    port: environment.PORT,
  },
  (info) => {
    // eslint-disable-next-line no-console
    console.log(`Server is running on http://localhost:${info.port}`);
  }
);
