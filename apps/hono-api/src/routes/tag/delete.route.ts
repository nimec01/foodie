import { createRoute, z } from '@hono/zod-openapi';
import { eq } from 'drizzle-orm';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import * as HttpStatusPhrases from 'stoker/http-status-phrases';
import { jsonContent } from 'stoker/openapi/helpers';
import { createErrorSchema } from 'stoker/openapi/schemas';
import database from '#/database';
import { selectTagsSchemaBase, tags } from '#/database/schema';
import { createRouter } from '#/lib/create-app';
import { notFoundSchema } from '#/lib/schemas';

const paramsSchema = z.object({
  id: z.uuid(),
});

const router = createRouter().openapi(
  createRoute({
    tags: ['Tags'],
    method: 'delete',
    path: '/{id}',
    request: {
      params: paramsSchema,
    },
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        selectTagsSchemaBase,
        'The deleted tag',
      ),
      [HttpStatusCodes.NOT_FOUND]: jsonContent(notFoundSchema, 'Tag not found'),
      [HttpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(
        createErrorSchema(paramsSchema),
        'The validation error(s)',
      ),
    },
  }),
  async (c) => {
    const { id } = c.req.valid('param');

    const [deleted] = await database
      .delete(tags)
      .where(eq(tags.id, id))
      .returning();

    if (!deleted) {
      return c.json(
        { message: HttpStatusPhrases.NOT_FOUND },
        HttpStatusCodes.NOT_FOUND,
      );
    }

    return c.json(deleted, HttpStatusCodes.OK);
  },
);

export default router;
