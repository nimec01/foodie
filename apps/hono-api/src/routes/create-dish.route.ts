import { createRouter } from '#/lib/create-app.js';
import { createRoute } from '@hono/zod-openapi';
import { jsonContent, jsonContentRequired } from 'stoker/openapi/helpers';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import dishes, {
  insertDishesSchema,
  selectDishesSchema,
} from '#/database/schema/dish';
import { createErrorSchema } from 'stoker/openapi/schemas';
import database from '#/database';
import { dishVariants } from '#/database/schema';

const router = createRouter().openapi(
  createRoute({
    tags: ['Dishes'],
    method: 'post',
    path: '/create-dish',
    request: {
      body: jsonContentRequired(insertDishesSchema, 'The dish to create'),
    },
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        selectDishesSchema,
        'Create a new dish'
      ),
      [HttpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(
        createErrorSchema(insertDishesSchema),
        'The validation error(s)'
      ),
    },
  }),
  async (c) => {
    const dishContent = c.req.valid('json');

    const [inserted] = await database
      .insert(dishes)
      .values(dishContent)
      .returning();

    const [insertedVariant] = await database
      .insert(dishVariants)
      .values({
        dishId: inserted.id,
        name: 'Default',
      })
      .returning();

    return c.json(
      {
        ...inserted,
        variants: [insertedVariant],
      },
      HttpStatusCodes.OK
    );
  }
);

export default router;
