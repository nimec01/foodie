import type { PinoLogger } from 'hono-pino';

export type AppBindings = {
  // eslint-disable-next-line @typescript-eslint/naming-convention
  Variables: {
    logger: PinoLogger;
  };
};
