import { DISH_TYPES } from '#/lib/consts';
import type { DishType } from '#/lib/types';
import { relations, sql } from 'drizzle-orm';
import { sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import dishVariants, { selectDishVariantsSchema } from './dish-variant';
import serveEvents from './serve-event';

const dishes = sqliteTable('dish', {
  id: text()
    .primaryKey()
    .default(sql`(uuid())`),
  name: text().notNull(),
  description: text(),
  type: text({ mode: 'json' }).notNull().default('lunch').$type<DishType>(),
});

export default dishes;

export const dishesRelations = relations(dishes, ({ many }) => ({
  variants: many(dishVariants),
  serveEvents: many(serveEvents),
}));

export const selectDishesSchema = createSelectSchema(dishes, {
  type: () => z.enum(DISH_TYPES).default('lunch'),
}).extend({
  variants: z.array(selectDishVariantsSchema).optional(),
});

export const insertDishesSchema = createInsertSchema(dishes, {
  type: () => z.enum(DISH_TYPES).default('lunch'),
});

export type Dish = z.infer<typeof selectDishesSchema>;
