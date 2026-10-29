import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';

import environment from '#/environment';
import { makeDatabaseFolderIfNotExists } from '#/lib/data-management';
import * as schema from './schema';

makeDatabaseFolderIfNotExists();

const client = createClient({
  url: environment.DATABASE_URL,
});

const database = drizzle(client, {
  schema,
});

export default database;
