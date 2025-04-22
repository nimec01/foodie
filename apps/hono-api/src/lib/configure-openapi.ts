import type { AppOpenApi } from './types';
import { Scalar } from '@Scalar/hono-api-reference';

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
    Scalar({
      theme: 'kepler',
      layout: 'classic',
      defaultHttpClient: {
        targetKey: 'js',
        clientKey: 'fetch',
      },
      url: '/doc',
    }),
  );
}
