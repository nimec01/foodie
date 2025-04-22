import process from 'node:process';
import { init as sentryInit } from '@sentry/nuxt';

if (process.env.NODE_ENV === 'production') {
  sentryInit({
    enabled: !!useRuntimeConfig().public.sentryDsn,
    dsn: useRuntimeConfig().public.sentryDsn,

    tracesSampleRate: 1,
  });
}
