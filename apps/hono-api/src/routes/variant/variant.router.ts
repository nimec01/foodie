import { createRouter } from '#/lib/create-app';
import createRoute from './create.route';
import deleteRoute from './delete.route';
import recipeRouter from './recipe/recipe.router';
import tagsRouter from './tags/tags.router';
import updateRoute from './update.route';

const router = createRouter()
  .basePath('/variant')
  .route('/', createRoute)
  .route('/', updateRoute)
  .route('/', deleteRoute)
  .route('/:id', recipeRouter)
  .route('/:id', tagsRouter);

export default router;
