import addDishVariant from '#/routes/add-dish-variant.route';
import createDish from '#/routes/create-dish.route';
import debugSentry from '#/routes/debug-sentry.route';
import deleteDishVariantRecipe from '#/routes/delete-dish-variant-recipe.route';
import deleteDishVariant from '#/routes/delete-dish-variant.route';
import deleteDish from '#/routes/delete-dish.route';
import deleteServeEvent from '#/routes/delete-serve-event.route';
import getDishDetails from '#/routes/get-dish-details.route';
import index from '#/routes/index.route';
import listDishes from '#/routes/list-dishes.route';
import listServeEvents from '#/routes/list-serve-events.route';
import nextWeekRecommendation from '#/routes/next-week-recommendation.route';
import serveDishVariant from '#/routes/serve-dish-variant.route';
import setDishVariantRecipe from '#/routes/set-dish-variant-recipe.route';
import thisWeekDishes from '#/routes/this-week-dishes.route';
import updateDishVariant from '#/routes/update-dish-variant.route';
import updateDish from '#/routes/update-dish.route';
import configureOpenApi from './lib/configure-openapi';
import createApp from './lib/create-app';

const app = createApp();

const routes = [
  index,
  listDishes,
  getDishDetails,
  createDish,
  updateDish,
  deleteDish,
  addDishVariant,
  updateDishVariant,
  deleteDishVariant,
  serveDishVariant,
  listServeEvents,
  deleteServeEvent,
  setDishVariantRecipe,
  deleteDishVariantRecipe,
  thisWeekDishes,
  nextWeekRecommendation,
  debugSentry,
] as const;

configureOpenApi(app);

routes.forEach((route) => {
  app.route('/', route);
});

export default app;

export type AppType = (typeof routes)[number];
