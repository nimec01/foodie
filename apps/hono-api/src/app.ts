import dataRouter from '#/routes/data/data.router';

import configureOpenApi from './lib/configure-openapi';
import createApp from './lib/create-app';
import dishRouter from './routes/dish/dish.router';
import serveEventsRouter from './routes/serve-event/serve-event.router';
import variantRouter from './routes/variant/variant.router';

const app = createApp()
  .basePath('/')
  .route('/', dishRouter)
  .route('/', dataRouter)
  .route('/', variantRouter)
  .route('/', serveEventsRouter);

configureOpenApi(app);

export default app;

export type AppType = typeof app;
