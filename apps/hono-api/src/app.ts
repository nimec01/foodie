import { OpenAPIHono } from '@hono/zod-openapi';
import { notFound, onError, serveEmojiFavicon } from 'stoker/middlewares';
import { requestId } from 'hono/request-id';
import type { PinoLogger } from 'hono-pino';
import { logger } from './middlewares/logger.js';

type AppBindings = {
  // eslint-disable-next-line @typescript-eslint/naming-convention
  Variables: {
    logger: PinoLogger;
  };
};

const app = new OpenAPIHono<AppBindings>();

app.use(requestId()).use(logger()).use(serveEmojiFavicon('🍟'));

app.get('/', (c) => {
  c.var.logger.info('Hello Hono!');
  return c.text('Hello Hono!');
});

app.notFound(notFound);

app.onError(onError);

export default app;
