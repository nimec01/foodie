import { createRoute, z } from '@hono/zod-openapi';
import { asc, eq, inArray } from 'drizzle-orm';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import * as HttpStatusPhrases from 'stoker/http-status-phrases';
import { jsonContent, jsonContentRequired } from 'stoker/openapi/helpers';
import { createErrorSchema } from 'stoker/openapi/schemas';
import database from '#/database';
import {
  dishVariants,
  dishVariantTags,
  selectTagsSchemaBase,
  tags,
} from '#/database/schema';
import { createRouter } from '#/lib/create-app';
import { notFoundSchema } from '#/lib/schemas';

const bodySchema = z.array(z.uuid());

const router = createRouter().openapi(
  createRoute({
    tags: ['Dish Variants'],
    method: 'post',
    path: '/',
    request: {
      params: z.object({
        id: z.uuid(),
      }),
      body: jsonContentRequired(bodySchema, 'List of tag IDs to assign to the dish variant'),
    },
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        z.array(selectTagsSchemaBase),
        'The updated list of tags for the dish variant',
      ),
      [HttpStatusCodes.NOT_FOUND]: jsonContent(
        notFoundSchema,
        'Dish variant not found',
      ),
      [HttpStatusCodes.UNPROCESSABLE_ENTITY]: jsonContent(
        createErrorSchema(bodySchema),
        'The validation error(s)',
      ),
    },
  }),
  async (c) => {
    const { id } = c.req.valid('param');
    const tagIds = c.req.valid('json');

    const dishVariant = await database.query.dishVariants.findFirst({
      where: eq(dishVariants.id, id),
    });

    if (!dishVariant) {
      return c.json(
        { message: HttpStatusPhrases.NOT_FOUND },
        HttpStatusCodes.NOT_FOUND,
      );
    }

    if (tagIds.length === 0) {
      await database
        .delete(dishVariantTags)
        .where(eq(dishVariantTags.dishVariantId, id));

      return c.json([], HttpStatusCodes.OK);
    }

    const existingTags = await database.query.tags.findMany({
      where: inArray(tags.id, tagIds),
      orderBy: asc(tags.name),
    });

    const missingIds = tagIds.filter(
      tagId => !existingTags.some(t => t.id === tagId),
    );

    if (missingIds.length > 0) {
      return c.json(
        {
          success: false,
          error: {
            issues: [
              {
                code: 'invalid_tag_ids',
                path: [],
                message: `The following tag IDs do not exist: ${missingIds.join(', ')}`,
              },
            ],
            name: 'ZodError',
          },
        },
        HttpStatusCodes.UNPROCESSABLE_ENTITY,
      );
    }

    await database.transaction(async (tx) => {
      await tx
        .delete(dishVariantTags)
        .where(eq(dishVariantTags.dishVariantId, id));

      await tx
        .insert(dishVariantTags)
        .values(tagIds.map(tagId => ({ dishVariantId: id, tagId })));
    });

    return c.json(existingTags, HttpStatusCodes.OK);
  },
);

export default router;
