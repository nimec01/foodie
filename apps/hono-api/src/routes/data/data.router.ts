import { createRouter } from '#/lib/create-app';

import exportRoute from './export.route';
import importRoute from './import.route';

const router = createRouter()
  .basePath('/data')
  .route('/', exportRoute)
  .route('/', importRoute);

export default router;
