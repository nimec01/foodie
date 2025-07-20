import { createRouter } from '#/lib/create-app';
import { createRoute, z } from '@hono/zod-openapi';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import { jsonContent } from 'stoker/openapi/helpers';

const router = createRouter().openapi(
  createRoute({
    tags: ['Debug'],
    method: 'get',
    path: '/debug/sentry',
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        z.object({
          message: z.string(),
        }),
        'Throws an error to test sentry integration',
      ),
    },
  }),
  (c) => {
    throw new Error('This is a test error for Sentry integration');

    return c.json({
      message: 'I just threw an error to test sentry integration',
    });
  },

);

export default router;
