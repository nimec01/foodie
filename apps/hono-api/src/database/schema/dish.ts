import type { DishType } from '#/lib/types';
import { relations, sql } from 'drizzle-orm';
import { sqliteTable, text } from 'drizzle-orm/sqlite-core';
import dishVariants from './dish-variant';

const dishes = sqliteTable('dish', {
  id: text()
    .primaryKey()
    .default(sql`(uuid())`),
  name: text().notNull(),
  description: text(),
  type: text({ mode: 'json' }).notNull().default('lunch').$type<DishType>(),
  createdAt: text()
    .notNull()
    .default(sql`(datetime('now'))`),
});

export default dishes;

export const dishesRelations = relations(dishes, ({ many }) => ({
  variants: many(dishVariants),
}));
