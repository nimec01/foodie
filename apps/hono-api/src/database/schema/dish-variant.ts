import { relations, sql } from 'drizzle-orm';
import { sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import dishes from './dish';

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
});

export default dishVariants;

export const dishVariantsRelations = relations(dishVariants, ({ one }) => ({
  dish: one(dishes, {
    fields: [dishVariants.dishId],
    references: [dishes.id],
  }),
}));

export const selectDishVariantsSchema = createSelectSchema(dishVariants);

export const insertDishVariantsSchema = createInsertSchema(dishVariants, {
  dishId: () => z.string().uuid(),
});

export type DishVariant = z.infer<typeof selectDishVariantsSchema>;
