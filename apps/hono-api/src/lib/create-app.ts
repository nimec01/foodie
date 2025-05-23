import type { AppBindings } from './types';
import environment from '#/environment';
import { loggingMiddleware } from '#/middlewares/logger';
import { OpenAPIHono } from '@hono/zod-openapi';
import { captureException } from '@sentry/node';
import { cors } from 'hono/cors';
import { requestId } from 'hono/request-id';
import { notFound, onError, serveEmojiFavicon } from 'stoker/middlewares';
import { defaultHook } from 'stoker/openapi';

export function createRouter() {
  return new OpenAPIHono<AppBindings>({
    strict: false,
    defaultHook,
  });
}

export default function createApp() {
  const app = createRouter();

  app.use(requestId()).use(loggingMiddleware()).use(serveEmojiFavicon('🍟'));

  app.notFound(notFound);

  app.onError((error, context) => {
    captureException(error);
    return onError(error, context);
  });

  app.use('*', async (c, next) => {
    const corsMiddlewareHandler = cors({
      origin: environment?.ALLOWED_ORIGINS || [],
    });

    return corsMiddlewareHandler(c, next);
  });

  return app;
}
