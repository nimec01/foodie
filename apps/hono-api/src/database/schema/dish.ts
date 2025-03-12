import type { DishType } from '#/lib/types';
import { sql } from 'drizzle-orm';
import { sqliteTable, text } from 'drizzle-orm/sqlite-core';

const dishes = sqliteTable('dish', {
  id: text()
    .primaryKey()
    .default(sql`(uuid())`),
  name: text().notNull(),
  description: text(),
  type: text({ mode: 'json' }).notNull().default('lunch').$type<DishType>(),
});

export default dishes;
