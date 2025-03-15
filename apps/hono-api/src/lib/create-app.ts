import environment from '#/environment';
import { logger } from '#/middlewares/logger';
import { OpenAPIHono } from '@hono/zod-openapi';
import { cors } from 'hono/cors';
import { requestId } from 'hono/request-id';
import { notFound, onError, serveEmojiFavicon } from 'stoker/middlewares';
import { defaultHook } from 'stoker/openapi';
import type { AppBindings } from './types';

export function createRouter() {
  return new OpenAPIHono<AppBindings>({
    strict: false,
    defaultHook,
  });
}

export default function createApp() {
  const app = createRouter();

  app.use(requestId()).use(logger()).use(serveEmojiFavicon('🍟'));

  app.notFound(notFound);

  app.onError(onError);

  app.use('*', async (c, next) => {
    const corsMiddlewareHandler = cors({
      origin: environment?.ALLOWED_ORIGINS?.split(';') || [],
    });

    return corsMiddlewareHandler(c, next);
  });

  return app;
}
