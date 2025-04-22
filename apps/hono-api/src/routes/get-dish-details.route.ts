import database from '#/database';
import { dishes, selectDishesSchema } from '#/database/schema';
import { createRouter } from '#/lib/create-app.js';
import { notFoundSchema } from '#/lib/schemas';
import { createRoute, z } from '@hono/zod-openapi';
import { eq } from 'drizzle-orm';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import * as HttpStatusPhrases from 'stoker/http-status-phrases';
import { jsonContent } from 'stoker/openapi/helpers';

const router = createRouter().openapi(
  createRoute({
    tags: ['Dishes'],
    method: 'get',
    path: '/get-dish-details',
    request: {
      query: z.object({
        id: z.string().uuid(),
      }),
    },
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        selectDishesSchema,
        'The requested dish',
      ),
      [HttpStatusCodes.NOT_FOUND]: jsonContent(
        notFoundSchema,
        'The requested dish was not found',
      ),
    },
  }),
  async (c) => {
    const { id } = c.req.valid('query');

    const result = await database.query.dishes.findFirst({
      where: eq(dishes.id, id),
      with: {
        variants: {
          with: {
            serveEvents: true,
          },
        },
      },
    });

    if (!result) {
      return c.json(
        {
          message: HttpStatusPhrases.NOT_FOUND,
        },
        HttpStatusCodes.NOT_FOUND,
      );
    }

    return c.json(result, HttpStatusCodes.OK);
  },
);

export default router;
