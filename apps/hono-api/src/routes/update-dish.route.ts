import database from '#/database';
import {
  dishes,
  insertDishesSchema,
  selectDishesSchema,
} from '#/database/schema';
import { ZOD_ERROR_CODES, ZOD_ERROR_MESSAGES } from '#/lib/consts';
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
  updateValues: insertDishesSchema.partial(),
});

const router = createRouter().openapi(
  createRoute({
    tags: ['Dishes'],
    method: 'post',
    path: '/update-dish',
    request: {
      body: jsonContentRequired(
        bodySchema,
        'The information of the dish and values to update',
      ),
    },
    responses: {
      [HttpStatusCodes.OK]: jsonContent(selectDishesSchema, 'The updated dish'),
      [HttpStatusCodes.NOT_FOUND]: jsonContent(
        notFoundSchema,
        'Dish not found',
      ),
      [HttpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(
        createErrorSchema(bodySchema),
        'The validation error(s)',
      ),
    },
  }),
  async (c) => {
    const body = c.req.valid('json');

    if (Object.keys(body.updateValues).length === 0) {
      return c.json(
        {
          success: false,
          error: {
            issues: [
              {
                code: ZOD_ERROR_CODES.INVALID_UPDATES,
                path: [],
                message: ZOD_ERROR_MESSAGES.NO_UPDATES,
              },
            ],
            name: 'ZodError',
          },
        },
        HttpStatusCodes.UNPROCESSABLE_ENTITY,
      );
    }

    const [dish] = await database
      .update(dishes)
      .set(body.updateValues)
      .where(eq(dishes.id, body.id))
      .returning();

    if (!dish) {
      return c.json(
        {
          message: HttpStatusPhrases.NOT_FOUND,
        },
        HttpStatusCodes.NOT_FOUND,
      );
    }

    return c.json(dish, HttpStatusCodes.OK);
  },
);

export default router;
