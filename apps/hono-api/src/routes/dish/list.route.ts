import type { DishType } from '#/lib/types';
import { createRoute, z } from '@hono/zod-openapi';
import { closestTo } from 'date-fns';
import { and, asc, desc, inArray, like } from 'drizzle-orm';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import { jsonContent } from 'stoker/openapi/helpers';
import database from '#/database';
import { dishes, selectDishesSchema } from '#/database/schema';
import { DISH_TYPES } from '#/lib/consts';
import { createRouter } from '#/lib/create-app.js';
import { dateObjectToDateString, mergeTags } from '#/lib/utility';

const router = createRouter().openapi(
  createRoute({
    tags: ['Dishes'],
    method: 'get',
    path: '/',
    request: {
      query: z.object({
        nameIncludes: z.string().optional(),
        nameStartsWith: z.string().optional(),
        nameEndsWith: z.string().optional(),

        type: z
          .union([
            z.enum(DISH_TYPES),
            z.array(z.enum(DISH_TYPES)),
          ])
          .optional(),

        descriptionIncludes: z.string().optional(),
        descriptionStartsWith: z.string().optional(),
        descriptionEndsWith: z.string().optional(),

        includeVariants: z.coerce.boolean().optional().default(false),
        includeLastServedDate: z.coerce.boolean().optional().default(false),
        sortBy: z.enum(['name', 'lastServedAt']).optional().default('name'),
        sortOrder: z.enum(['asc', 'desc']).optional().default('asc'),
      }),
    },
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        z.array(selectDishesSchema.extend({
          variantAmount: z.number(),
          hasRecipe: z.boolean(),
        })),
        'List of dishes',
      ),
    },
  }),
  async (c) => {
    const {
      nameIncludes,
      nameStartsWith,
      nameEndsWith,
      type,
      descriptionIncludes,
      descriptionStartsWith,
      descriptionEndsWith,
      includeVariants,
      includeLastServedDate,
      sortBy,
      sortOrder,
    } = c.req.valid('query');

    const typeList: DishType[] = [];
    if (type && Array.isArray(type)) {
      typeList.push(...type);
    } else if (type) {
      typeList.push(type);
    }

    // Determine database ordering for sortable fields
    let orderBy;
    if (sortBy === 'name') {
      orderBy = sortOrder === 'asc'
        ? asc(dishes.name)
        : desc(dishes.name);
    }
    // For lastServedAt, we'll sort after computing the dates

    const result = await database.query.dishes.findMany({
      where: and(
        nameIncludes
          ? like(dishes.name, `%${nameIncludes}%`)
          : undefined,
        nameStartsWith
          ? like(dishes.name, `${nameStartsWith}%`)
          : undefined,
        nameEndsWith
          ? like(dishes.name, `%${nameEndsWith}`)
          : undefined,
        type
          ? inArray(dishes.type, typeList)
          : undefined,
        descriptionIncludes
          ? like(dishes.description, `%${descriptionIncludes}%`)
          : undefined,
        descriptionStartsWith
          ? like(dishes.description, `${descriptionStartsWith}%`)
          : undefined,
        descriptionEndsWith
          ? like(dishes.description, `%${descriptionEndsWith}`)
          : undefined,
      ),
      orderBy,
      with: {
        variants: {
          with: {
            serveEvents: true,
            dishVariantTags: {
              with: {
                tag: true,
              },
            },
          },
        },
      },
    });

    const resultWithComputedFields = result.map((dish) => {
      const variantsWithTags = dish.variants.map(({ dishVariantTags, ...variant }) => ({
        ...variant,
        tags: dishVariantTags.map(dvt => dvt.tag),
      }));

      return {
        ...dish,
        variants: variantsWithTags,
        tags: mergeTags(variantsWithTags.map(v => v.tags)),
        lastServedAt: dateObjectToDateString(
          closestTo(
            new Date(),
            variantsWithTags.flatMap(v =>
              v.serveEvents.map(serveEvent => serveEvent.servedAt),
            ),
          ),
        ),
      };
    });

    // Sort by lastServedAt if requested (has to be done after computing the dates)
    let finalResult = resultWithComputedFields;
    if (sortBy === 'lastServedAt') {
      finalResult = resultWithComputedFields.sort((a, b) => {
        const aDate = a.lastServedAt ?? '';
        const bDate = b.lastServedAt ?? '';

        // Handle null/undefined dates - put dishes that have never been served first when sorting by lastServedAt
        if (!aDate && !bDate)
          return 0;
        if (!aDate) {
          return sortOrder === 'asc'
            ? -1
            : 1;
        }
        if (!bDate) {
          return sortOrder === 'asc'
            ? 1
            : -1;
        }

        return sortOrder === 'asc'
          ? aDate.localeCompare(bDate)
          : bDate.localeCompare(aDate);
      });
    }

    return c.json(
      finalResult.map(d => ({
        ...d,
        variants: includeVariants ? d.variants : undefined,
        lastServedAt: includeLastServedDate ? d.lastServedAt : undefined,
        variantAmount: d.variants.length,
        hasRecipe: d.variants.some(v => !!v.recipe),
      })),
    );
  },
);

export default router;
