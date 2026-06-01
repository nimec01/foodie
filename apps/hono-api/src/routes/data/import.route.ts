import { createRoute, z } from '@hono/zod-openapi';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import { jsonContent, jsonContentRequired } from 'stoker/openapi/helpers';
import { createErrorSchema } from 'stoker/openapi/schemas';
import database from '#/database';
import {
  dishes,
  dishVariants,
  serveEvents,
} from '#/database/schema';
import { createRouter } from '#/lib/create-app.js';
import { exportSchema } from '#/routes/data/export.route';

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
      body: jsonContentRequired(exportSchema, 'The data to import'),
    },
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        importResultSchema,
        'Summary of imported records',
      ),
      [HttpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(
        createErrorSchema(exportSchema),
        'The validation error(s)',
      ),
    },
  }),
  async (c) => {
    const { dishes: dishData } = c.req.valid('json');

    if (dishData.length === 0) {
      return c.json(
        { importedDishes: 0, importedVariants: 0, importedServeEvents: 0 },
        HttpStatusCodes.OK,
      );
    }

    // Assign new IDs upfront to remap foreign key relationships
    const dishInserts = dishData.map(dish => ({
      newId: crypto.randomUUID(),
      dish,
    }));

    const variantInserts = dishInserts.flatMap(({ newId: newDishId, dish }) =>
      dish.variants.map(variant => ({
        newId: crypto.randomUUID(),
        newDishId,
        variant,
      })),
    );

    const serveEventInserts = variantInserts.flatMap(
      ({ newId: newVariantId, variant }) =>
        variant.serveEvents.map(serveEvent => ({
          newVariantId,
          serveEvent,
        })),
    );

    await database.transaction(async (tx) => {
      // Batch-insert all dishes
      await tx.insert(dishes).values(
        dishInserts.map(({ newId, dish }) => ({
          id: newId,
          name: dish.name,
          description: dish.description,
          type: dish.type,
        })),
      );

      // Batch-insert all variants
      if (variantInserts.length > 0) {
        await tx.insert(dishVariants).values(
          variantInserts.map(({ newId, newDishId, variant }) => ({
            id: newId,
            dishId: newDishId,
            name: variant.name,
            description: variant.description,
            recipe: variant.recipe,
            isAvailableForRecommendations: variant.isAvailableForRecommendations,
          })),
        );
      }

      // Batch-insert all serve events
      if (serveEventInserts.length > 0) {
        await tx.insert(serveEvents).values(
          serveEventInserts.map(({ newVariantId, serveEvent }) => ({
            dishVariantId: newVariantId,
            servedAt: serveEvent.servedAt,
          })),
        );
      }
    });

    return c.json(
      {
        importedDishes: dishInserts.length,
        importedVariants: variantInserts.length,
        importedServeEvents: serveEventInserts.length,
      },
      HttpStatusCodes.OK,
    );
  },
);

export default router;
