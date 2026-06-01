import { createRoute, z } from '@hono/zod-openapi';
import { eq } from 'drizzle-orm';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import * as HttpStatusPhrases from 'stoker/http-status-phrases';
import { jsonContent } from 'stoker/openapi/helpers';
import database from '#/database';
import { dishes, selectDishesSchema } from '#/database/schema';
import { createRouter } from '#/lib/create-app.js';
import { notFoundSchema } from '#/lib/schemas';
import { mergeTags } from '#/lib/utility';

const router = createRouter().openapi(
  createRoute({
    tags: ['Dishes'],
    method: 'get',
    path: '/{id}',
    request: {
      params: z.object({
        id: z.uuid(),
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
    const { id } = c.req.valid('param');

    const result = await database.query.dishes.findFirst({
      where: eq(dishes.id, id),
      with: {
        variants: {
          with: {
            dishVariantTags: {
              with: {
                tag: true,
              },
            },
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

    const variantsWithTags = result.variants.map(({ dishVariantTags, ...variant }) => ({
      ...variant,
      tags: dishVariantTags.map(dvt => dvt.tag),
    }));

    return c.json(
      {
        ...result,
        variants: variantsWithTags,
        tags: mergeTags(variantsWithTags.map(v => v.tags)),
      },
      HttpStatusCodes.OK,
    );
  },
);

export default router;
