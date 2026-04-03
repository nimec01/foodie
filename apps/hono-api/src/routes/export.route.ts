import database from '#/database';
import { selectDishesSchema } from '#/database/schema';
import { createRouter } from '#/lib/create-app.js';
import { createRoute, z } from '@hono/zod-openapi';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import { jsonContent } from 'stoker/openapi/helpers';

export const exportSchema = z.object({
  dishes: z.array(
    selectDishesSchema.extend({
      variants: z
        .array(
          selectDishesSchema.shape.variants.unwrap().element.extend({
            serveEvents: z.array(
              z.object({
                id: z.string(),
                dishVariantId: z.string(),
                servedAt: z.string().date(),
              }),
            ),
          }),
        )
        .default([]),
    }),
  ),
});

const router = createRouter().openapi(
  createRoute({
    tags: ['Data'],
    method: 'get',
    path: '/export',
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        exportSchema,
        'Exported data as JSON',
      ),
    },
  }),
  async (c) => {
    const result = await database.query.dishes.findMany({
      with: {
        variants: {
          with: {
            serveEvents: true,
          },
        },
      },
    });

    return c.json({ dishes: result }, HttpStatusCodes.OK);
  },
);

export default router;
