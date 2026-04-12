import { createRouter } from '#/lib/create-app';
import createRoute from './create.route';
import deleteRoute from './delete.route';
import detailsRoute from './details.route';
import listRoute from './list.route';
import updateRoute from './update.route';

const router = createRouter()
  .basePath('/dish')
  .route('/', listRoute)
  .route('/', createRoute)
  .route('/', detailsRoute)
  .route('/', updateRoute)
  .route('/', deleteRoute);

export default router;
