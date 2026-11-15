import packageJson from '!!/package.json' with { type: 'json' };
import { createRoute, z } from '@hono/zod-openapi';
import { gte } from 'drizzle-orm';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import { jsonContent } from 'stoker/openapi/helpers';
import database from '#/database';
import { selectDishesSchema, selectServeEventsSchema, serveEvents } from '#/database/schema';
import { createRouter } from '#/lib/create-app.js';
import { dateObjectToDateString } from '#/lib/utility';

const exportMetaSchema = z.object({
  version: z.string(),
  exportedAt: z.iso.date(),
});

export const exportSchema = z.object({
  meta: exportMetaSchema.optional(),
  dishes: z.array(
    selectDishesSchema.extend({
      variants: z.array(
        selectDishesSchema.shape.variants.unwrap().element.extend({
          serveEvents: z.array(
            selectServeEventsSchema.omit({ dishVariant: true }),
          ),
        }),
      ),
    }),
  ),
});

const router = createRouter().openapi(
  createRoute({
    tags: ['Data'],
    method: 'get',
    path: '/export',
    request: {
      query: z.object({
        'ignore-serve-events-before': z.iso.date().optional(),
      }),
    },
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        exportSchema,
        'Exported data as JSON',
      ),
    },
  }),
  async (c) => {
    const ignoreServeEventsBefore = c.req.valid('query')['ignore-serve-events-before'];

    const result = await database.query.dishes.findMany({
      with: {
        variants: {
          with: {
            serveEvents: ignoreServeEventsBefore
              ? {
                  where: gte(serveEvents.servedAt, ignoreServeEventsBefore),
                }
              : true,
          },
        },
      },
    });

    return c.json(
      {
        meta: {
          version: packageJson.version,
          exportedAt: dateObjectToDateString(new Date())!,
        },
        dishes: result,
      },
      HttpStatusCodes.OK,
    );
  },
);

export default router;
