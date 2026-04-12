import { createRouter } from '#/lib/create-app';
import deleteRoute from './delete.route';
import updateRoute from './update.route';

const router = createRouter()
  .basePath('/recipe')
  .route('/', updateRoute)
  .route('/', deleteRoute);

export default router;
