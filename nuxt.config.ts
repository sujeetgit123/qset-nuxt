// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // Nuxt modules — @nuxtjs/tailwindcss replaces Bootstrap from the Angular app
  modules: ['@nuxtjs/tailwindcss'],

  app: {
    head: {
      titleTemplate: '%s · QSet',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'QSet (Themis) — bar-exam prep platform, Nuxt migration' },
      ],
    },
  },

  // Angular's `environment.ts` equivalent.
  // Anything under `public` is available on client + server via useRuntimeConfig().
  // Override without code changes: NUXT_PUBLIC_API_BASE=https://localhost:7111/api/
  runtimeConfig: {
    public: {
      // .NET API (qset-web/QSet): http profile -> http://localhost:5213, https -> https://localhost:7111
      // https://localhost:7111/swagger/index.html
      apiBase: 'https://localhost:7111/api/',
      pageSize: 5,
    },
  },
})
