import { serve } from '@hono/node-server';
import app from './app.js';
import environment from './environment.js';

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
