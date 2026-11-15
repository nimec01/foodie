import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import environment from '#/environment';
import packageJSON from '../../package.json' with { type: 'json' };
import { logger } from './logger';

const metaDirectoryPath = join(environment.DATA_DIRECTORY, 'meta');

export function makeDatabaseFolderIfNotExists() {
  if (!environment.DATABASE_URL.startsWith('file:')) {
    return;
  }

  const databasePath = environment.DATABASE_URL
    .slice('file:'.length)
    .split(/[?#]/)[0];
  const databaseFolder = dirname(databasePath);

  if (databaseFolder === '.' || existsSync(databaseFolder)) {
    return;
  }

  logger.debug('Database folder does not exist. Creating it...');
  try {
    mkdirSync(databaseFolder, { recursive: true });
  } catch (error) {
    logger.error(`Error creating database folder: ${error}`);
  }
}

export function makeDataFolderIfNotExists() {
  const folderExists = existsSync(environment.DATA_DIRECTORY);

  if (!folderExists) {
    logger.debug('Data folder does not exist. Creating it...');
    try {
      mkdirSync(environment.DATA_DIRECTORY, { recursive: true });
    } catch (error) {
      logger.error(`Error creating data folder: ${error}`);
    }
  }
}

export function writeVersionFile(): boolean {
  const versionFilePath = join(metaDirectoryPath, 'version.txt');

  const fileExists = existsSync(versionFilePath);
  const versionInFile = fileExists
    ? readFileSync(versionFilePath, 'utf-8')
    : undefined;

  if (!fileExists || versionInFile !== packageJSON.version) {
    logger.debug('Version file does not exist or version has changed. Creating/updating it...');
    try {
      mkdirSync(metaDirectoryPath, { recursive: true });
      writeFileSync(versionFilePath, packageJSON.version);
      return true;
    } catch (error) {
      logger.error(`Error writing version file: ${error}`);
    }
  }

  return false;
}
