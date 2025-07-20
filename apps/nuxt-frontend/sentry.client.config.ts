import { init as sentryInit } from '@sentry/nuxt';

if (process.env.NODE_ENV === 'production') {
  console.log('Instrumenting Sentry for client-side Nuxt...');
  sentryInit({
    enabled: !!useRuntimeConfig().public.sentryDsn,
    dsn: useRuntimeConfig().public.sentryDsn,

    tracesSampleRate: 1,
    debug: true,
  });
}
