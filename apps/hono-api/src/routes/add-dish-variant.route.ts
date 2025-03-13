import database from '#/database';
import dishVariants, {
  insertDishVariantsSchema,
  selectDishVariantsSchema,
} from '#/database/schema/dish-variant';
import { createRouter } from '#/lib/create-app.js';
import { createRoute } from '@hono/zod-openapi';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import { jsonContent, jsonContentRequired } from 'stoker/openapi/helpers';
import { createErrorSchema } from 'stoker/openapi/schemas';

const router = createRouter().openapi(
  createRoute({
    tags: ['Dish Variants'],
    method: 'post',
    path: '/add-dish-variant',
    request: {
      body: jsonContentRequired(
        insertDishVariantsSchema,
        'The dish variant to create'
      ),
    },
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        selectDishVariantsSchema,
        'Create a new dish variant'
      ),
      [HttpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(
        createErrorSchema(insertDishVariantsSchema),
        'The validation error(s)'
      ),
    },
  }),
  async (c) => {
    const dishVariantContent = c.req.valid('json');

    const [inserted] = await database
      .insert(dishVariants)
      .values(dishVariantContent)
      .returning();

    return c.json(inserted, HttpStatusCodes.OK);
  }
);

export default router;
