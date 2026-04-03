import database from '#/database';
import { dishVariants, selectDishVariantsSchema, serveEvents } from '#/database/schema';
import { createRouter } from '#/lib/create-app.js';
import { createRoute, z } from '@hono/zod-openapi';
import { eq, max } from 'drizzle-orm';
import * as HttpStatusCodes from 'stoker/http-status-codes';
import { jsonContent } from 'stoker/openapi/helpers';

const WEEKDAYS = [
  'monday',
  'tuesday',
  'wednesday',
  'thursday',
  'friday',
  'saturday',
  'sunday',
] as const;

type Weekday = (typeof WEEKDAYS)[number];

// Variants never served before are sorted first (treated as oldest)
const NEVER_SERVED_DATE = '0000-01-01';

const nextWeekRecommendationSchema = z.object({
  monday: selectDishVariantsSchema.nullable(),
  tuesday: selectDishVariantsSchema.nullable(),
  wednesday: selectDishVariantsSchema.nullable(),
  thursday: selectDishVariantsSchema.nullable(),
  friday: selectDishVariantsSchema.nullable(),
  saturday: selectDishVariantsSchema.nullable(),
  sunday: selectDishVariantsSchema.nullable(),
});

const router = createRouter().openapi(
  createRoute({
    tags: ['Serve Events'],
    method: 'get',
    path: '/next-week-recommendation',
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        nextWeekRecommendationSchema,
        'Dish variant recommendations for each day of next week',
      ),
    },
  }),
  async (c) => {
    const available = await database.query.dishVariants.findMany({
      where: eq(dishVariants.isAvailableForRecommendations, true),
      with: {
        dish: true,
      },
    });

    // Sort by last served date ascending (least recently served first)
    const lastServedMap = new Map<string, string>();
    if (available.length > 0) {
      const recentEvents = await database
        .select({
          dishVariantId: serveEvents.dishVariantId,
          lastServedAt: max(serveEvents.servedAt),
        })
        .from(serveEvents)
        .groupBy(serveEvents.dishVariantId);

      for (const event of recentEvents) {
        if (event.lastServedAt) {
          lastServedMap.set(event.dishVariantId, event.lastServedAt);
        }
      }
    }

    const sorted = [...available].sort((a, b) => {
      const aDate = lastServedMap.get(a.id) ?? NEVER_SERVED_DATE;
      const bDate = lastServedMap.get(b.id) ?? NEVER_SERVED_DATE;
      return aDate < bDate ? -1 : aDate > bDate ? 1 : 0;
    });

    const recommendation: Record<Weekday, (typeof available)[number] | null> = {
      monday: null,
      tuesday: null,
      wednesday: null,
      thursday: null,
      friday: null,
      saturday: null,
      sunday: null,
    };

    if (sorted.length > 0) {
      // When fewer variants are available than days, cycle through them
      for (let i = 0; i < WEEKDAYS.length; i++) {
        recommendation[WEEKDAYS[i]] = sorted[i % sorted.length];
      }
    }

    return c.json(recommendation);
  },
);

export default router;
