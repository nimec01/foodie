import { relations } from 'drizzle-orm';
import { primaryKey, sqliteTable, text } from 'drizzle-orm/sqlite-core';
import dishVariants from './dish-variant';
import tags from './tag';

const dishVariantTags = sqliteTable(
  'dishVariantTag',
  {
    dishVariantId: text()
      .notNull()
      .references(() => dishVariants.id, { onDelete: 'cascade' }),
    tagId: text()
      .notNull()
      .references(() => tags.id, { onDelete: 'cascade' }),
  },
  table => [
    primaryKey({
      columns: [table.dishVariantId, table.tagId],
    }),
  ],
);

export default dishVariantTags;

export const dishVariantTagsRelations = relations(dishVariantTags, ({ one }) => ({
  dishVariant: one(dishVariants, {
    fields: [dishVariantTags.dishVariantId],
    references: [dishVariants.id],
  }),
  tag: one(tags, {
    fields: [dishVariantTags.tagId],
    references: [tags.id],
  }),
}));
