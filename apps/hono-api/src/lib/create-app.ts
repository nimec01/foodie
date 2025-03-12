import { OpenAPIHono } from '@hono/zod-openapi';
import { notFound, onError, serveEmojiFavicon } from 'stoker/middlewares';
import { requestId } from 'hono/request-id';
import { logger } from '#/middlewares/logger.js';
import type { AppBindings } from './types.js';

export default function createApp() {
  const app = new OpenAPIHono<AppBindings>();

  app.use(requestId()).use(logger()).use(serveEmojiFavicon('🍟'));

  app.notFound(notFound);

  app.onError(onError);

  return app;
}
