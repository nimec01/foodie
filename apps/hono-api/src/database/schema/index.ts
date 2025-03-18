import { DISH_TYPES } from '#/lib/consts';
import { dateObjectToDateString } from '#/lib/utility';
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';
import dishes from './dish';
import dishVariants from './dish-variant';
import serveEvents from './serve-event';

export { default as dishes, dishesRelations } from './dish';
export { default as dishVariants, dishVariantsRelations } from './dish-variant';
export { default as serveEvents, serveEventsRelations } from './serve-event';

// zod schemas

export const selectDishVariantsSchema = createSelectSchema(dishVariants);

export const insertDishVariantsSchema = createInsertSchema(dishVariants, {
  dishId: () => z.string().uuid(),
});

export type DishVariant = z.infer<typeof selectDishVariantsSchema>;

export const selectDishesSchema = createSelectSchema(dishes, {
  type: () => z.enum(DISH_TYPES).default('lunch'),
}).extend({
  variants: z.array(selectDishVariantsSchema).optional(),
});

export const insertDishesSchema = createInsertSchema(dishes, {
  type: () => z.enum(DISH_TYPES).default('lunch'),
});

export type Dish = z.infer<typeof selectDishesSchema>;

export const selectServeEventsSchema = createSelectSchema(serveEvents, {
  servedAt: () => z.string().date(),
}).extend({
  dishVariant: selectDishVariantsSchema.optional(),
});

export const insertServeEventsSchema = createInsertSchema(serveEvents, {
  servedAt: z
    .string()
    .date()
    .optional()
    .default(dateObjectToDateString(new Date())),
});

export type ServeEvent = z.infer<typeof selectServeEventsSchema>;
