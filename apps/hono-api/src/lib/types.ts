import type { OpenAPIHono } from '@hono/zod-openapi';
import type { PinoLogger } from 'hono-pino';
import type { DISH_TYPES } from './consts';

export type AppBindings = {
  // eslint-disable-next-line @typescript-eslint/naming-convention
  Variables: {
    logger: PinoLogger;
  };
};

export type AppOpenApi = OpenAPIHono<AppBindings>;

export type DishType = (typeof DISH_TYPES)[number];
