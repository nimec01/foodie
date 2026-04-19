import { createRouter } from '#/lib/create-app';
import updateRoute from './update.route';

const router = createRouter()
  .basePath('/tags')
  .route('/', updateRoute);

export default router;
