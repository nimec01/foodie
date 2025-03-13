import { DISH_TYPES } from '#/lib/consts';
import type { DishType } from '#/lib/types';
import { sql } from 'drizzle-orm';
import { sqliteTable, text } from 'drizzle-orm/sqlite-core';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';

const dishes = sqliteTable('dish', {
  id: text()
    .primaryKey()
    .default(sql`(uuid())`),
  name: text().notNull(),
  description: text(),
  type: text({ mode: 'json' }).notNull().default('lunch').$type<DishType>(),
});

export default dishes;

export const selectDishesSchema = createSelectSchema(dishes);

export const insertDishesSchema = createInsertSchema(dishes, {
  type: () => z.enum(DISH_TYPES).default('lunch'),
});
