import index from '#/routes/index.route';
import configureOpenApi from './lib/configure-openapi.js';
import createApp from './lib/create-app.js';

const app = createApp();

const routes = [index];

configureOpenApi(app);

routes.forEach((route) => {
  app.route('/', route);
});

export default app;
