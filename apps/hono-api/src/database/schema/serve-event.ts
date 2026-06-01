import { relations, sql } from 'drizzle-orm';
import { sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { dateObjectToDateString } from '#/lib/utility';
import dishVariants from './dish-variant';

const serveEvents = sqliteTable('serveEvents', {
  id: text()
    .primaryKey()
    .default(sql`(uuid())`),
  dishVariantId: text()
    .notNull()
    .references(() => dishVariants.id, {
      onDelete: 'cascade',
    }),
  servedAt: text()
    .notNull()
    .$defaultFn(() => dateObjectToDateString(new Date())!),
});

export default serveEvents;

export const serveEventsRelations = relations(serveEvents, ({ one }) => ({
  dishVariant: one(dishVariants, {
    fields: [serveEvents.dishVariantId],
    references: [dishVariants.id],
  }),
}));
