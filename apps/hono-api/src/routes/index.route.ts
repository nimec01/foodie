/* eslint-disable @typescript-eslint/naming-convention */
import { createRouter } from '#/lib/create-app.js';
import { createRoute, z } from '@hono/zod-openapi';

const router = createRouter().openapi(
  createRoute({
    method: 'get',
    path: '/',
    responses: {
      200: {
        content: {
          'application/json': {
            schema: z.object({
              message: z.string(),
            }),
          },
        },
        description: 'Foodie API Index',
      },
    },
  }),
  (c) =>
    c.json({
      message: 'This is Foodie API 🍟',
    })
);

export default router;
