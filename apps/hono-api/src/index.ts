import { serve } from '@hono/node-server';
import app from './app.js';
import { migrateDatabase } from './database/migrate.js';
import environment from './environment.js';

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
