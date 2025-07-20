import { init as sentryInit } from '@sentry/nuxt';

if (process.env.NODE_ENV === 'production') {
  console.log('Instrumenting Sentry for server-side Nuxt...');
  const runtimeConfig = useRuntimeConfig();
  sentryInit({
    enabled: !!runtimeConfig.public.sentryDsn,
    dsn: runtimeConfig.public.sentryDsn,

    tracesSampleRate: 1,
    debug: true,
  });
}
