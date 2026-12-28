// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/image',
    '@nuxt/ui',
    '@nuxt/content',
    'motion-v/nuxt',
    '@nuxtjs/seo'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  site: {
    url: 'https://godden.dev',
    name: 'Morgan Godden - Software Engineer',
    description: 'Portfolio of Morgan Godden, a Software Engineer based in the United Kingdom specializing in user-centered digital experiences.',
    defaultLocale: 'en'
  },

  content: {
    experimental: {
      sqliteConnector: 'native'
    }
  },

  // MontCS (briefly MonCS) has its own site, and its legal pages here may still be linked from the TikTok app form
  routeRules: {
    '/montcs/**': { redirect: { to: 'https://montcs.com/**', statusCode: 301 } },
    '/moncs/**': { redirect: { to: 'https://montcs.com/**', statusCode: 301 } }
  },

  compatibilityDate: '2024-11-01',

  nitro: {
    prerender: {
      routes: [
        '/'
      ],
      crawlLinks: true
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  ogImage: {
    zeroRuntime: true
  }
})
