import database from '#/database';
import { dishes, selectDishesSchema } from '#/database/schema';
import { DISH_TYPES } from '#/lib/consts';
import { createRouter } from '#/lib/create-app.js';
import type { DishType } from '#/lib/types';
import { dateObjectToDateString } from '#/lib/utility';
import { createRoute, z } from '@hono/zod-openapi';
import { closestTo } from 'date-fns';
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
        includeLastServedDate: z.coerce.boolean().optional().default(false),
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
      includeLastServedDate,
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
        variants: {
          with: {
            serveEvents: true,
          },
        },
      },
    });

    const resultWithLastServedDate = result.map((dish) => ({
      ...dish,
      lastServedAt: dateObjectToDateString(
        closestTo(
          new Date(),
          dish.variants.flatMap((v) =>
            v.serveEvents.map((serveEvent) => serveEvent.servedAt)
          )
        )
      ),
    }));

    return c.json(
      resultWithLastServedDate.map((d) => ({
        ...d,
        variants: includeVariants ? d.variants : undefined,
        lastServedAt: includeLastServedDate ? d.lastServedAt : undefined,
      }))
    );
  }
);

export default router;
