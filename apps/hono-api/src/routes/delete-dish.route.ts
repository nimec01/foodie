import database from '#/database';
import dishes, { selectDishesSchema } from '#/database/schema/dish';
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
    tags: ['Dishes'],
    method: 'post',
    path: '/delete-dish',
    request: {
      body: jsonContentRequired(bodySchema, 'The id of the dish to delete'),
    },
    responses: {
      [HttpStatusCodes.OK]: jsonContent(selectDishesSchema, 'The deleted dish'),
      [HttpStatusCodes.NOT_FOUND]: jsonContent(
        notFoundSchema,
        'Dish not found'
      ),
      [HttpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(
        createErrorSchema(bodySchema),
        'The validation error(s)'
      ),
    },
  }),
  async (c) => {
    const body = c.req.valid('json');

    const [dish] = await database
      .delete(dishes)
      .where(eq(dishes.id, body.id))
      .returning();

    if (!dish) {
      return c.json(
        {
          message: HttpStatusPhrases.NOT_FOUND,
        },
        HttpStatusCodes.NOT_FOUND
      );
    }

    return c.json(dish, HttpStatusCodes.OK);
  }
);

export default router;
