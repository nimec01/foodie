import database from '#/database';
import serveEvents, {
  selectServeEventsSchema,
} from '#/database/schema/serve-event';
import { createRouter } from '#/lib/create-app.js';
import { notFoundSchema } from '#/lib/schemas';
import { createRoute, z } from '@hono/zod-openapi';
import { eq } from 'drizzle-orm';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import * as HttpStatusPhrases from 'stoker/http-status-phrases';
import { jsonContent, jsonContentRequired } from 'stoker/openapi/helpers';
import { createErrorSchema } from 'stoker/openapi/schemas';

const bodySchema = z.object({
  id: z.string().uuid(),
});

const router = createRouter().openapi(
  createRoute({
    tags: ['Serve Events'],
    method: 'post',
    path: '/delete-serve-event',
    request: {
      body: jsonContentRequired(
        bodySchema,
        'The id of the server event to delete'
      ),
    },
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        selectServeEventsSchema,
        'The deleted serve event'
      ),
      [HttpStatusCodes.NOT_FOUND]: jsonContent(
        notFoundSchema,
        'Serve event not found'
      ),
      [HttpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(
        createErrorSchema(bodySchema),
        'The validation error(s)'
      ),
    },
  }),
  async (c) => {
    const body = c.req.valid('json');

    const [serveEvent] = await database
      .delete(serveEvents)
      .where(eq(serveEvents.id, body.id))
      .returning();

    if (!serveEvent) {
      return c.json(
        {
          message: HttpStatusPhrases.NOT_FOUND,
        },
        HttpStatusCodes.NOT_FOUND
      );
    }

    return c.json(serveEvent, HttpStatusCodes.OK);
  }
);

export default router;
