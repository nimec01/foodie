import { dateObjectToDateString } from '#/lib/utility';
import { relations, sql } from 'drizzle-orm';
import { sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import dishVariants, { selectDishVariantsSchema } from './dish-variant';

const serveEvents = sqliteTable('serveEvents', {
  id: text()
    .primaryKey()
    .default(sql`(uuid())`),
  dishVariantId: text()
    .notNull()
    .references(() => dishVariants.id),
  servedAt: text()
    .notNull()
    .$defaultFn(() => dateObjectToDateString(new Date())),
});

export default serveEvents;

export const serveEventsRelations = relations(serveEvents, ({ one }) => ({
  dishVariant: one(dishVariants, {
    fields: [serveEvents.dishVariantId],
    references: [dishVariants.id],
  }),
}));

export const selectServeEventsSchema = createSelectSchema(serveEvents, {
  servedAt: () => z.string().date(),
}).extend({
  dishVariant: selectDishVariantsSchema.optional(),
});

export const insertServeEventsSchema = createInsertSchema(serveEvents, {
  servedAt: z
    .string()
    .date()
    .optional()
    .default(dateObjectToDateString(new Date())),
});

export type ServeEvent = z.infer<typeof selectServeEventsSchema>;
