import database from '#/database';
import { selectServeEventsSchema, serveEvents } from '#/database/schema';
import { createRouter } from '#/lib/create-app.js';
import { dateObjectToDateString } from '#/lib/utility';
import { createRoute, z } from '@hono/zod-openapi';
import { and, gte, lte } from 'drizzle-orm';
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

function getCurrentWeekDates(): Record<Weekday, string> {
  const now = new Date();
  const dayOfWeek = now.getDay(); // 0 = Sunday, 1 = Monday, ...
  const daysToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const monday = new Date(now);
  monday.setDate(now.getDate() + daysToMonday);

  const result = {} as Record<Weekday, string>;
  for (let i = 0; i < 7; i++) {
    const date = new Date(monday);
    date.setDate(monday.getDate() + i);
    result[WEEKDAYS[i]] = dateObjectToDateString(date)!;
  }
  return result;
}

const thisWeekDishesSchema = z.object({
  monday: z.array(selectServeEventsSchema),
  tuesday: z.array(selectServeEventsSchema),
  wednesday: z.array(selectServeEventsSchema),
  thursday: z.array(selectServeEventsSchema),
  friday: z.array(selectServeEventsSchema),
  saturday: z.array(selectServeEventsSchema),
  sunday: z.array(selectServeEventsSchema),
});

const router = createRouter().openapi(
  createRoute({
    tags: ['Serve Events'],
    method: 'get',
    path: '/this-week-dishes',
    responses: {
      [HttpStatusCodes.OK]: jsonContent(
        thisWeekDishesSchema,
        'Dishes served this week grouped by weekday',
      ),
    },
  }),
  async (c) => {
    const weekDates = getCurrentWeekDates();

    const result = await database.query.serveEvents.findMany({
      where: and(
        gte(serveEvents.servedAt, weekDates.monday),
        lte(serveEvents.servedAt, weekDates.sunday),
      ),
      with: {
        dishVariant: {
          with: {
            dish: true,
          },
        },
      },
    });

    const grouped: Record<Weekday, typeof result> = {
      monday: [],
      tuesday: [],
      wednesday: [],
      thursday: [],
      friday: [],
      saturday: [],
      sunday: [],
    };

    for (const event of result) {
      for (const day of WEEKDAYS) {
        if (event.servedAt === weekDates[day]) {
          grouped[day].push(event);
          break;
        }
      }
    }

    return c.json(grouped);
  },
);

export default router;
