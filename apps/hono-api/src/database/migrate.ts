import child_process from 'node:child_process';

import { dirname, join } from 'node:path';
import environment from '#/environment';
import { logger } from '#/lib/logger';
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

export async function migrateDatabase() {
  logger.debug('Migrating database...');
  try {
    await migrate(database, {
      migrationsFolder: './drizzle/migrations',
    });
    logger.info('Database migrated successfully');
  } catch (error) {
    logger.error(`Error migrating database: ${error}`);
  }
}

export async function backupDatabase() {
  logger.debug('Backing up database...');
  if (!environment.DATABASE_URL?.startsWith('file:')) {
    logger.warn('Database URL is not a file URL, skipping backup.');
    return;
  }

  const backupDir = dirname(environment.DATABASE_URL);
  if (!backupDir) {
    logger.warn('Unknown backup directory, skipping backup.');
    return;
  }

  // eslint-disable-next-line e18e/prefer-static-regex
  const backupFileName = `backup-${new Date().toISOString().replace(/:/g, '-')}.db`;

  try {
    const backupFilePath = join(backupDir, backupFileName);
    await exec(`sqlite3 -cmd ".timeout 30000" "${environment.DATABASE_URL}?mode=ro" ".backup '${backupFilePath}'"`);
    logger.info(`Backup was successful. Backup file created at: ${backupFilePath}`);
  } catch (error) {
    logger.error(`Error backing up database: ${error}`);
  }
}
