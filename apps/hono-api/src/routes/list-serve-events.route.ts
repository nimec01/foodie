import database from '#/database';
import { selectServeEventsSchema, serveEvents } from '#/database/schema';
import { createRouter } from '#/lib/create-app.js';
import { createRoute, z } from '@hono/zod-openapi';
import { and, eq, gt, lt } from 'drizzle-orm';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import { jsonContent } from 'stoker/openapi/helpers';

const router = createRouter().openapi(
  createRoute({
    tags: ['Serve Events'],
    method: 'get',
    path: '/list-serve-events',
    request: {
      query: z.object({
        dishVariantId: z.string().uuid().optional(),
        includeDishVariant: z.coerce.boolean().optional().default(false),
        before: z.string().date().optional(),
        after: z.string().date().optional(),
      }),
    },
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        z.array(selectServeEventsSchema),
        'List of serve events',
      ),
    },
  }),
  async (c) => {
    const { dishVariantId, includeDishVariant, before, after }
      = c.req.valid('query');

    const result = await database.query.serveEvents.findMany({
      where: and(
        dishVariantId
          ? eq(serveEvents.dishVariantId, dishVariantId)
          : undefined,
        before ? lt(serveEvents.servedAt, before) : undefined,
        after ? gt(serveEvents.servedAt, after) : undefined,
      ),
      with: {
        dishVariant: includeDishVariant
          ? {
              with: {
                dish: true,
              },
            }
          : undefined,
      },
    });

    return c.json(result);
  },
);

export default router;
