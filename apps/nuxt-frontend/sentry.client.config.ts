import { init as sentryInit } from '@sentry/nuxt';

// eslint-disable-next-line node/prefer-global/process
if (process.env.NODE_ENV === 'production') {
  sentryInit({
    enabled: !!useRuntimeConfig().public.sentryDsn,
    dsn: useRuntimeConfig().public.sentryDsn,

    tracesSampleRate: 1,
  });
}
