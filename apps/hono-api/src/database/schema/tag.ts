import { relations, sql } from 'drizzle-orm';
import { sqliteTable, text } from 'drizzle-orm/sqlite-core';
import dishVariantTags from './dish-variant-tag';

const tags = sqliteTable('tag', {
  id: text()
    .primaryKey()
    .default(sql`(uuid())`),
  name: text().notNull().unique(),
});

export default tags;

export const tagsRelations = relations(tags, ({ many }) => ({
  dishVariantTags: many(dishVariantTags),
}));
