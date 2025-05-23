import { logger } from '#/lib/logger';
import { pinoLogger } from 'hono-pino';

export function loggingMiddleware() {
  return pinoLogger({
    pino: logger,
    http: {},
  });
}
