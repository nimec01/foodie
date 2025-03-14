import { migrate } from 'drizzle-orm/libsql/migrator';
import database from '.';

/* eslint-disable no-console */
export async function migrateDatabase() {
  console.log('Migrating database...');
  try {
    await migrate(database, {
      migrationsFolder: './drizzle/migrations',
    });
    console.log('Database migrated successfully');
  } catch (error) {
    console.error('Error migrating database:', error);
  }
}
