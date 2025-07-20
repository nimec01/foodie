import { init as sentryInit } from '@sentry/nuxt';

if (process.env.NODE_ENV === 'production') {
  console.log('Instrumenting Sentry for server-side Nuxt...');
  sentryInit({
    enabled: !!process.env.SENTRY_DSN,
    dsn: process.env.SENTRY_DSN,

    tracesSampleRate: 1,
    debug: true,
  });
}
