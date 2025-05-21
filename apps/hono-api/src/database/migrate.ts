import child_process from 'node:child_process';

import { dirname, join } from 'node:path';
import environment from '#/environment';
import { migrate } from 'drizzle-orm/libsql/migrator';
import database from '.';

async function exec(command: string) {
  return new Promise((resolve, reject) => {
    child_process.exec(command, (error, stdout, stderr) => {
      if (error) {
        reject(new Error(`Error executing command: ${error.message}`));
      } else if (stderr) {
        reject(new Error(`Error in command output: ${stderr}`));
      } else {
        resolve(stdout);
      }
    });
  });
}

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

export async function backupDatabase() {
  console.log('Backing up database...');
  console.log('DB_FILE:', environment.DATABASE_URL);
  if (!environment.DATABASE_URL?.startsWith('file:')) {
    console.log('Database URL is not a file URL, skipping backup.');
    return;
  }

  const backupDir = dirname(environment.DATABASE_URL);
  if (!backupDir) {
    console.log('Unknown backup directory, skipping backup.');
    return;
  }

  const backupFileName = `backup-${new Date().toISOString().replace(/:/g, '-')}.db`;

  try {
    const backupFilePath = join(backupDir, backupFileName);
    await exec(`sqlite3 -cmd ".timeout 30000" "${environment.DATABASE_URL}?mode=ro" ".backup '${backupFilePath}'"`);
    console.log('Backup was successful. Backup file created at:', backupFilePath);
  } catch (error) {
    console.error('Error backing up database:', error);
  }
}
