import addDishVariant from '#/routes/add-dish-variant.route';
import createDish from '#/routes/create-dish.route';
import deleteDishVariant from '#/routes/delete-dish-variant.route';
import deleteDish from '#/routes/delete-dish.route';
import index from '#/routes/index.route';
import listDishes from '#/routes/list-dishes.route.js';
import updateDishVariant from '#/routes/update-dish-variant.route';
import updateDish from '#/routes/update-dish.route';
import configureOpenApi from './lib/configure-openapi.js';
import createApp from './lib/create-app.js';

const app = createApp();

const routes = [
  index,
  listDishes,
  createDish,
  updateDish,
  deleteDish,
  addDishVariant,
  updateDishVariant,
  deleteDishVariant,
];

configureOpenApi(app);

routes.forEach((route) => {
  app.route('/', route);
});

export default app;
