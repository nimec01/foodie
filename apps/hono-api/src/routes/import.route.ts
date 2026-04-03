import database from '#/database';
import {
  dishes,
  dishVariants,
  selectDishesSchema,
  serveEvents,
} from '#/database/schema';
import { createRouter } from '#/lib/create-app.js';
import { createRoute, z } from '@hono/zod-openapi';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import { jsonContent, jsonContentRequired } from 'stoker/openapi/helpers';
import { createErrorSchema } from 'stoker/openapi/schemas';

const importSchema = z.object({
  dishes: z.array(selectDishesSchema),
});

const importResultSchema = z.object({
  importedDishes: z.number(),
  importedVariants: z.number(),
  importedServeEvents: z.number(),
});

const router = createRouter().openapi(
  createRoute({
    tags: ['Data'],
    method: 'post',
    path: '/import',
    request: {
      body: jsonContentRequired(importSchema, 'The data to import'),
    },
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        importResultSchema,
        'Summary of imported records',
      ),
      [HttpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(
        createErrorSchema(importSchema),
        'The validation error(s)',
      ),
    },
  }),
  async (c) => {
    const { dishes: dishData } = c.req.valid('json');

    let importedDishes = 0;
    let importedVariants = 0;
    let importedServeEvents = 0;

    for (const dish of dishData) {
      const [insertedDish] = await database
        .insert(dishes)
        .values({
          name: dish.name,
          description: dish.description,
          type: dish.type,
        })
        .returning();

      importedDishes++;

      for (const variant of dish.variants ?? []) {
        const [insertedVariant] = await database
          .insert(dishVariants)
          .values({
            dishId: insertedDish.id,
            name: variant.name,
            description: variant.description,
            recipe: variant.recipe,
            isAvailableForRecommendations: variant.isAvailableForRecommendations,
          })
          .returning();

        importedVariants++;

        for (const serveEvent of variant.serveEvents ?? []) {
          await database.insert(serveEvents).values({
            dishVariantId: insertedVariant.id,
            servedAt: serveEvent.servedAt,
          });

          importedServeEvents++;
        }
      }
    }

    return c.json(
      { importedDishes, importedVariants, importedServeEvents },
      HttpStatusCodes.OK,
    );
  },
);

export default router;
