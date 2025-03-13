import database from '#/database';
import serveEvents, {
  selectServeEventsSchema,
} from '#/database/schema/serve-event';
import { createRouter } from '#/lib/create-app.js';
import { createRoute, z } from '@hono/zod-openapi';
import { eq } from 'drizzle-orm';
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
      }),
    },
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        z.array(selectServeEventsSchema),
        'List of serve events'
      ),
    },
  }),
  async (c) => {
    const { dishVariantId } = c.req.valid('query');

    const result = await database.query.serveEvents.findMany({
      where: dishVariantId
        ? eq(serveEvents.dishVariantId, dishVariantId)
        : undefined,
    });

    return c.json(result);
  }
);

export default router;
