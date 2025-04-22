import process from 'node:process';
import { init as sentryInit } from '@sentry/nuxt';

sentryInit({
  enabled: !!process.env.SENTRY_DSN,
  dsn: process.env.SENTRY_DSN,

  tracesSampleRate: 1,
});
