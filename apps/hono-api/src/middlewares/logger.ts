import { pinoLogger } from 'hono-pino';
import { logger } from '#/lib/logger';

export function loggingMiddleware() {
  return pinoLogger({
    pino: logger,
    http: {},
  });
}
