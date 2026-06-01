import { createRoute } from '@hono/zod-openapi';
import { asc } from 'drizzle-orm';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import { jsonContent } from 'stoker/openapi/helpers';
import database from '#/database';
import { selectTagsSchemaBase, tags } from '#/database/schema';
import { createRouter } from '#/lib/create-app';

const router = createRouter().openapi(
  createRoute({
    tags: ['Tags'],
    method: 'get',
    path: '/',
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        selectTagsSchemaBase.array(),
        'List of tags',
      ),
    },
  }),
  async (c) => {
    const result = await database.query.tags.findMany({
      orderBy: asc(tags.name),
    });

    return c.json(result, HttpStatusCodes.OK);
  },
);

export default router;
