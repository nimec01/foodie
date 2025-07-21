import { init as sentryInit } from '@sentry/nuxt';

if (process.env.NODE_ENV === 'production') {
  console.log('Instrumenting Sentry for client-side Nuxt...');
  const runtimeConfig = useRuntimeConfig();
  const appConfig = useAppConfig();
  sentryInit({
    enabled: !!runtimeConfig.public.sentryDsn,
    dsn: runtimeConfig.public.sentryDsn,
    environment: 'production',
    release: appConfig.nuxt.version,

    tracesSampleRate: 1,
    debug: true,
  });
}
