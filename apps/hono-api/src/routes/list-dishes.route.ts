import database from '#/database';
import dishes, { selectDishesSchema } from '#/database/schema/dish';
import { DISH_TYPES } from '#/lib/consts';
import { createRouter } from '#/lib/create-app.js';
import type { DishType } from '#/lib/types';
import { createRoute, z } from '@hono/zod-openapi';
import { and, inArray, like } from 'drizzle-orm';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import { jsonContent } from 'stoker/openapi/helpers';

const router = createRouter().openapi(
  createRoute({
    tags: ['Dishes'],
    method: 'get',
    path: '/list-dishes',
    request: {
      query: z.object({
        nameIncludes: z.string().optional(),
        nameStartsWith: z.string().optional(),
        nameEndsWith: z.string().optional(),

        type: z
          .union([z.enum(DISH_TYPES), z.array(z.enum(DISH_TYPES))])
          .optional(),

        descriptionIncludes: z.string().optional(),
        descriptionStartsWith: z.string().optional(),
        descriptionEndsWith: z.string().optional(),

        includeVariants: z.coerce.boolean().optional().default(false),
      }),
    },
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        z.array(selectDishesSchema),
        'List of dishes'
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
    } = c.req.valid('query');

    const typeList: DishType[] = [];
    if (type && Array.isArray(type)) {
      typeList.push(...type);
    } else if (type) {
      typeList.push(type);
    }

    const result = await database.query.dishes.findMany({
      where: and(
        nameIncludes ? like(dishes.name, `%${nameIncludes}%`) : undefined,
        nameStartsWith ? like(dishes.name, `${nameStartsWith}%`) : undefined,
        nameEndsWith ? like(dishes.name, `%${nameEndsWith}`) : undefined,
        type ? inArray(dishes.type, typeList) : undefined,
        descriptionIncludes
          ? like(dishes.description, `%${descriptionIncludes}%`)
          : undefined,
        descriptionStartsWith
          ? like(dishes.description, `${descriptionStartsWith}%`)
          : undefined,
        descriptionEndsWith
          ? like(dishes.description, `%${descriptionEndsWith}`)
          : undefined
      ),
      with: {
        variants: includeVariants ? true : undefined,
      },
    });

    return c.json(result);
  }
);

export default router;
