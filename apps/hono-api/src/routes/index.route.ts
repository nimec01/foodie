import { createRouter } from '#/lib/create-app.js';
import { createRoute, z } from '@hono/zod-openapi';
import { jsonContent } from 'stoker/openapi/helpers';
import * as HttpStatusCodes from 'stoker/http-status-codes';

const router = createRouter().openapi(
  createRoute({
    tags: ['Index'],
    method: 'get',
    path: '/',
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        z.object({
          message: z.string(),
        }),
        'Foodie API Index'
      ),
    },
  }),
  (c) =>
    c.json({
      message: 'This is Foodie API 🍟',
    })
);

export default router;
