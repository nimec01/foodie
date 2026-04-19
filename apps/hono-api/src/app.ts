import dataRouter from '#/routes/data/data.router';

import configureOpenApi from './lib/configure-openapi';
import createApp from './lib/create-app';
import dishRouter from './routes/dish/dish.router';
import indexRoute from './routes/index.route';
import serveEventsRouter from './routes/serve-event/serve-event.router';
import tagRouter from './routes/tag/tag.router';
import variantRouter from './routes/variant/variant.router';

const app = createApp()
  .basePath('/')
  .route('/', indexRoute)
  .route('/', dishRouter)
  .route('/', dataRouter)
  .route('/', variantRouter)
  .route('/', serveEventsRouter)
  .route('/', tagRouter);

configureOpenApi(app);

export default app;

export type AppType = typeof app;
