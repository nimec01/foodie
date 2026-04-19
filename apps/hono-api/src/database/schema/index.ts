import { DISH_TYPES } from '#/lib/consts';
import { dateObjectToDateString } from '#/lib/utility';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import dishes from './dish';
import dishVariants from './dish-variant';
import serveEvents from './serve-event';
import tags from './tag';

export { default as dishes, dishesRelations } from './dish';
export { default as dishVariants, dishVariantsRelations } from './dish-variant';
export { default as dishVariantTags, dishVariantTagsRelations } from './dish-variant-tag';
export { default as serveEvents, serveEventsRelations } from './serve-event';
export { default as tags, tagsRelations } from './tag';

// zod schemas

export const selectServeEventsSchemaBase = createSelectSchema(serveEvents, {
  servedAt: () => z.iso.date(),
});

export const selectDishesSchemaBase = createSelectSchema(dishes, {
  type: () => z.enum(DISH_TYPES).default('lunch'),
});

export const selectTagsSchemaBase = createSelectSchema(tags);

export const insertTagsSchema = createInsertSchema(tags);

export const selectDishVariantsSchemaBase = createSelectSchema(dishVariants);

export const selectDishVariantsSchema = selectDishVariantsSchemaBase.extend({
  serveEvents: z.array(selectServeEventsSchemaBase).optional(),
  tags: z.array(selectTagsSchemaBase).optional(),
});

export const insertDishVariantsSchema = createInsertSchema(dishVariants, {
  dishId: () => z.uuid(),
});

export const selectDishesSchema = selectDishesSchemaBase.extend({
  variants: z.array(selectDishVariantsSchema).optional(),
  lastServedAt: z.iso.date().optional(),
  tags: z.array(selectTagsSchemaBase).optional(),
});

export const insertDishesSchema = createInsertSchema(dishes, {
  type: () => z.enum(DISH_TYPES).default('lunch'),
});

export const selectServeEventsSchema = selectServeEventsSchemaBase.extend({
  dishVariant: selectDishVariantsSchema.optional(),
});

export const insertServeEventsSchema = createInsertSchema(serveEvents, {
  servedAt: z
    .iso
    .date()
    .optional()
    .default(dateObjectToDateString(new Date())!),
});

export type Tag = z.infer<typeof selectTagsSchemaBase>;
export type DishVariant = z.infer<typeof selectDishVariantsSchema>;
export type Dish = z.infer<typeof selectDishesSchema>;
export type ServeEvent = z.infer<typeof selectServeEventsSchema>;
