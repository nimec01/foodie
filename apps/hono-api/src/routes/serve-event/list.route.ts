import { createRoute, z } from '@hono/zod-openapi';
import { and, eq, gt, lt, sql } from 'drizzle-orm';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import { jsonContent } from 'stoker/openapi/helpers';
import database from '#/database';
import { dishes, dishVariants, selectDishesSchemaBase, selectDishVariantsSchemaBase, selectServeEventsSchemaBase, serveEvents } from '#/database/schema';
import { createRouter } from '#/lib/create-app.js';
import { createPaginatedDataSchema, paginationQueryParamsSchema } from '#/lib/schemas';

const responseSchema = selectServeEventsSchemaBase.extend({
  dish: selectDishesSchemaBase.optional(),
  dishVariant: selectDishVariantsSchemaBase.optional(),
});

const router = createRouter().openapi(
  createRoute({
    tags: ['Serve Events'],
    method: 'get',
    path: '/',
    request: {
      query: paginationQueryParamsSchema.extend({
        dishId: z.uuid().optional(),
        dishVariantId: z.uuid().optional(),
        includeDishVariant: z.coerce.boolean().optional().default(false),
        includeDish: z.coerce.boolean().optional().default(false),
        before: z.iso.date().optional(),
        after: z.iso.date().optional(),
      }).superRefine((input, context) => {
        if (input.includeDish && !input.includeDishVariant) {
          context.addIssue({
            code: 'invalid_value',
            input: input.includeDish,
            values: [false],
          });
        }
      }),
    },
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        createPaginatedDataSchema(responseSchema.extend({
          variantName: z.string(),
        })),
        'List of serve events',
      ),
    },
  }),
  async (c) => {
    const { page, pageSize, dishId, dishVariantId, includeDishVariant, includeDish, before, after }
      = c.req.valid('query');

    const dishSelection = {
      dish: {
        id: dishes.id,
        description: dishes.description,
        name: dishes.name,
        type: dishes.type,
      },
    };

    const dishVariantSelection = {
      dishVariant: {
        description: dishVariants.description,
        dishId: dishVariants.dishId,
        id: dishVariants.id,
        isAvailableForRecommendations: dishVariants.isAvailableForRecommendations,
        name: dishVariants.name,
        recipe: dishVariants.recipe,
      },
    };

    const filters = and(
      dishId
        ? eq(dishVariants.dishId, dishId)
        : undefined,
      dishVariantId
        ? eq(serveEvents.dishVariantId, dishVariantId)
        : undefined,
      before
        ? lt(serveEvents.servedAt, before)
        : undefined,
      after
        ? gt(serveEvents.servedAt, after)
        : undefined,
    );

    const { events, totalCount } = await database.transaction(async (tx) => {
      const events = await tx
        .select({
          id: serveEvents.id,
          dishVariantId: serveEvents.dishVariantId,
          servedAt: serveEvents.servedAt,
          variantName: dishVariants.name,
          ...(includeDishVariant
            ? dishVariantSelection
            : {}),
          ...(includeDish
            ? dishSelection
            : {}),
        })
        .from(serveEvents)
        .innerJoin(dishVariants, eq(serveEvents.dishVariantId, dishVariants.id))
        .innerJoin(dishes, eq(dishVariants.dishId, dishes.id))
        .where(filters)
        .orderBy(sql`${serveEvents.servedAt} desc`)
        .limit(pageSize)
        .offset((page - 1) * pageSize);

      const totalCount = await tx
        .select({
          count: sql<number>`count(*)`,
        })
        .from(serveEvents)
        .innerJoin(dishVariants, eq(serveEvents.dishVariantId, dishVariants.id))
        .innerJoin(dishes, eq(dishVariants.dishId, dishes.id))
        .where(filters)
        .orderBy(sql`${serveEvents.servedAt} desc`);

      return {
        events,
        totalCount,
      };
    });

    return c.json({
      data: events,
      meta: {
        totalPages: Math.ceil(totalCount.at(0)!.count / pageSize),
        currentPage: page,
        pageSize,
      },
    }, HttpStatusCodes.OK);
  },
);

export default router;
