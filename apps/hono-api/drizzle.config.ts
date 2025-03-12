/* eslint-disable import-x/no-extraneous-dependencies */
import environment from '#/environment';
import { defineConfig } from 'drizzle-kit';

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
