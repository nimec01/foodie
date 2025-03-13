import database from '#/database';
import serveEvents, {
  insertServeEventsSchema,
  selectServeEventsSchema,
} from '#/database/schema/serve-event';
import { createRouter } from '#/lib/create-app.js';
import { createRoute } from '@hono/zod-openapi';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import { jsonContent, jsonContentRequired } from 'stoker/openapi/helpers';
import { createErrorSchema } from 'stoker/openapi/schemas';

const router = createRouter().openapi(
  createRoute({
    tags: ['Serve Events'],
    method: 'post',
    path: '/serve-dish-variant',
    request: {
      body: jsonContentRequired(
        insertServeEventsSchema,
        'The serve event to create'
      ),
    },
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        selectServeEventsSchema,
        'Create a new serve event'
      ),
      [HttpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(
        createErrorSchema(insertServeEventsSchema),
        'The validation error(s)'
      ),
    },
  }),
  async (c) => {
    const serveEventContent = c.req.valid('json');

    const [inserted] = await database
      .insert(serveEvents)
      .values(serveEventContent)
      .returning();

    return c.json(inserted, HttpStatusCodes.OK);
  }
);

export default router;
