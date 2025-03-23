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
  modules: ['@nuxt/eslint', '@nuxt/icon', 'notivue/nuxt'],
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
});
