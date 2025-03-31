import tailwindcss from '@tailwindcss/vite';

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  css: [
    '~/assets/css/main.css',
    'notivue/animations.css',
    'vue-final-modal/style.css',
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  runtimeConfig: {
    public: {
      apiUrl: process.env.NUXT_PUBLIC_API_URL || 'http://localhost:9999/',
      sentryDsn: process.env.SENTRY_DSN || '',
    },
  },
  sourcemap: { client: 'hidden' },
  modules: [
    '@nuxt/eslint',
    '@nuxt/icon',
    'notivue/nuxt',
    '@sentry/nuxt/module',
  ],
  notivue: {
    position: 'bottom-right',
    limit: 5,
    notifications: {
      global: {
        duration: 5000,
      },
    },
  },
  icon: {
    size: '1rem',
  },
  app: {
    head: {
      title: 'Foodie',
      htmlAttrs: {
        lang: 'de',
      },
    },
  },
  sentry: process.env.SENTRY_AUTH_TOKEN
    ? {
        sourceMapsUploadOptions: {
          org: 'nimec',
          project: 'foodie-frontend',
          authToken: process.env.SENTRY_AUTH_TOKEN,
        },
      }
    : undefined,
});
