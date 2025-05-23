import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import environment from '#/environment';
import packageJSON from '../../package.json' with { type: 'json' };

const metaDirectoryPath = join(environment.DATA_DIRECTORY, 'meta');

export function makeDataFolderIfNotExists() {
  const folderExists = existsSync(environment.DATA_DIRECTORY);

  if (!folderExists) {
    // eslint-disable-next-line no-console
    console.log('Data folder does not exist. Creating it...');
    try {
      mkdirSync(environment.DATA_DIRECTORY, { recursive: true });
    } catch (error) {
      console.error('Error creating data folder:', error);
    }
  }
}

export function writeVersionFile(): boolean {
  const versionFilePath = join(metaDirectoryPath, 'version.txt');

  const fileExists = existsSync(versionFilePath);
  const versionInFile = fileExists ? readFileSync(versionFilePath, 'utf-8') : undefined;

  if (!fileExists || versionInFile !== packageJSON.version) {
    try {
      mkdirSync(metaDirectoryPath, { recursive: true });
      writeFileSync(versionFilePath, packageJSON.version);
      return true;
    } catch (error) {
      console.error('Error writing version file:', error);
    }
  }

  return false;
}
