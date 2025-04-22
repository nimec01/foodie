import database from '#/database';
import { dishVariants, selectDishVariantsSchema } from '#/database/schema';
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
  recipe: z.string().min(1),
});

const router = createRouter().openapi(
  createRoute({
    tags: ['Dish Variants'],
    method: 'post',
    path: '/set-dish-variant-recipe',
    request: {
      body: jsonContentRequired(
        bodySchema,
        'The dish variant ID and recipe JSON string',
      ),
    },
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        selectDishVariantsSchema,
        'The updated dish variant with recipe',
      ),
      [HttpStatusCodes.NOT_FOUND]: jsonContent(
        notFoundSchema,
        'Dish Variant not found',
      ),
      [HttpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(
        createErrorSchema(bodySchema),
        'The validation error(s)',
      ),
    },
  }),
  async (c) => {
    const body = c.req.valid('json');

    const [dishVariant] = await database
      .update(dishVariants)
      .set({ recipe: body.recipe })
      .where(eq(dishVariants.id, body.id))
      .returning();

    if (!dishVariant) {
      return c.json(
        {
          message: HttpStatusPhrases.NOT_FOUND,
        },
        HttpStatusCodes.NOT_FOUND,
      );
    }

    return c.json(dishVariant, HttpStatusCodes.OK);
  },
);

export default router;
