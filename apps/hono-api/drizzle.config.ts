import { defineConfig } from 'drizzle-kit';
import environment from '#/environment';

export default defineConfig({
  schema: './src/database/schema/index.ts',
  out: './drizzle/migrations',

  dbCredentials: {
    url: environment.DATABASE_URL,
  },

  verbose: true,
  strict: true,
  dialect: 'sqlite',
});
