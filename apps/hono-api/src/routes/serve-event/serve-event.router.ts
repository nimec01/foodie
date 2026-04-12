import { createRouter } from '#/lib/create-app';
import createRoute from './create.route';
import deleteRoute from './delete.route';
import listRoute from './list.route';

const router = createRouter()
  .basePath('/serve-event')
  .route('/', listRoute)
  .route('/', createRoute)
  .route('/', deleteRoute);

export default router;
