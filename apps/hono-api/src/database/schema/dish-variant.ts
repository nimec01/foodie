import { relations, sql } from 'drizzle-orm';
import { integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import dishes from './dish';
import dishVariantTags from './dish-variant-tag';
import serveEvents from './serve-event';

const dishVariants = sqliteTable('dishVariant', {
  id: text()
    .primaryKey()
    .default(sql`(uuid())`),
  dishId: text()
    .notNull()
    .references(() => dishes.id, {
      onDelete: 'cascade',
    }),
  name: text().notNull(),
  description: text(),
  recipe: text(), // JSON string containing Lexical editor state
  isAvailableForRecommendations: integer({ mode: 'boolean' }).notNull().default(true),
});

export default dishVariants;

export const dishVariantsRelations = relations(
  dishVariants,
  ({ one, many }) => ({
    dish: one(dishes, {
      fields: [dishVariants.dishId],
      references: [dishes.id],
    }),
    serveEvents: many(serveEvents),
    dishVariantTags: many(dishVariantTags),
  }),
);
