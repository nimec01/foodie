import environment from '#/environment';
import pino from 'pino';
import pretty from 'pino-pretty';

export const logger = pino(
  {
    level: environment.LOG_LEVEL,
  },
  environment.NODE_ENV === 'production' ? undefined : pretty(),
);

export function logEnvironment() {
  logger.debug('Environment variables:');
  logger.debug(`NODE_ENV=${environment.NODE_ENV}`);
  logger.debug(`PORT=${environment.PORT}`);
  logger.debug(`LOG_LEVEL=${environment.LOG_LEVEL}`);
  logger.debug(`DATA_DIRECTORY=${environment.DATA_DIRECTORY}`);
  logger.debug(`DATABASE_URL=${environment.DATABASE_URL}`);
  logger.debug(`ALLOWED_ORIGINS=${environment.ALLOWED_ORIGINS}`);
  logger.debug(`SENTRY_DSN=${environment.SENTRY_DSN}`);
}
