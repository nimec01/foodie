import environment from '#/environment';
import { createClient } from '@libsql/client';

import { drizzle } from 'drizzle-orm/libsql';
import * as schema from './schema';

const client = createClient({
  url: environment.DATABASE_URL,
});

const database = drizzle(client, {
  schema,
});

export default database;
