import environment from '#/environment.js';
import { pinoLogger } from 'hono-pino';
import { pino } from 'pino';
import pretty from 'pino-pretty';

export function logger() {
  return pinoLogger({
    pino: pino(
      {
        level: environment.LOG_LEVEL,
      },
      environment.NODE_ENV === 'production' ? undefined : pretty()
    ),
    http: {},
  });
}
