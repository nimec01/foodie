import { apiReference } from '@scalar/hono-api-reference';
import type { AppOpenApi } from './types.js';

import packageJSon from '../../package.json' with { type: 'json' };

export default function configureOpenApi(app: AppOpenApi) {
  app.doc('/doc', {
    openapi: '3.0.0',
    info: {
      version: packageJSon.version,
      title: 'Foodie API',
    },
  });

  app.get(
    '/reference',
    apiReference({
      theme: 'kepler',
      layout: 'classic',
      defaultHttpClient: {
        targetKey: 'js',
        clientKey: 'fetch',
      },
      spec: {
        url: '/doc',
      },
    })
  );
}
