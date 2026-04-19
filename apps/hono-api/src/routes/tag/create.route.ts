import database from '#/database';
import { insertTagsSchema, selectTagsSchemaBase, tags } from '#/database/schema';
import { createRouter } from '#/lib/create-app';
import { createRoute } from '@hono/zod-openapi';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import { jsonContent, jsonContentRequired } from 'stoker/openapi/helpers';
import { createErrorSchema } from 'stoker/openapi/schemas';

const router = createRouter().openapi(
  createRoute({
    tags: ['Tags'],
    method: 'post',
    path: '/',
    request: {
      body: jsonContentRequired(insertTagsSchema, 'The tag to create'),
    },
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        selectTagsSchemaBase,
        'The created tag',
      ),
      [HttpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(
        createErrorSchema(insertTagsSchema),
        'The validation error(s)',
      ),
    },
  }),
  async (c) => {
    const tagContent = c.req.valid('json');

    const [inserted] = await database
      .insert(tags)
      .values(tagContent)
      .returning();

    return c.json(inserted, HttpStatusCodes.OK);
  },
);

export default router;
