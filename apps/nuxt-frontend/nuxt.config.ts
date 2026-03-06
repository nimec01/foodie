import tailwindcss from '@tailwindcss/vite';

import packageJSON from './package.json' with { type: 'json' };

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
    // @ts-expect-error I don't know why this fails
    plugins: [tailwindcss()],
  },
  runtimeConfig: {
    public: {
      apiUrl: process.env.NUXT_PUBLIC_API_URL || 'http://localhost:9999/',
      sentryDsn: process.env.NUXT_PUBLIC_SENTRY_DSN || '',
    },
  },
  appConfig: {
    nuxt: {
      version: packageJSON.version ?? '0.0.0',
    },
  },
  sourcemap: { client: 'hidden' },
  modules: [
    '@nuxt/eslint',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/fonts',
    'notivue/nuxt',
    '@sentry/nuxt/module',
    '@vueuse/nuxt',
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
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },
  sentry: process.env.SENTRY_AUTH_TOKEN
    ? {
        sourceMapsUploadOptions: {
          org: 'nimec',
          project: 'foodie-frontend',
          authToken: process.env.SENTRY_AUTH_TOKEN,
          release: {
            name: packageJSON.version,
          },
        },
      }
    : undefined,
  eslint: {
    config: {
      standalone: false,
    },
  },
  fonts: {
    defaults: {
      weights: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
      styles: ['normal', 'italic'],
    },
    assets: {
      prefix: '/_fonts/',
    },
    provider: 'google',
  },
});
