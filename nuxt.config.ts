// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxtjs/i18n',
    '@nuxtjs/seo',
    '@nuxt/scripts'
  ],

  devtools: {
    enabled: true
  },

  app: {
    head: {
      htmlAttrs: {
        class: 'light'
      },
      link: [
        { rel: 'icon', type: 'image/png', href: '/favicon.png' }
      ]
    }
  },

  css: ['~/assets/css/main.css'],

  site: {
    url: 'https://dokio.shop',
    name: 'Dokio',
    description: 'Egyptian e-commerce platform for merchants.'
  },

  colorMode: {
    preference: 'light',
    fallback: 'light'
  },

  routeRules: {
    '/': { prerender: true },
    '/en': { prerender: true },
    '/sitemap.xml': { prerender: true },
    '/robots.txt': { prerender: true }
  },

  scripts: {
    registry: {
      googleAnalytics: {
        id: 'G-KBZGLMKZXW',
        trigger: 'onNuxtReady'
      }
    }
  },

  compatibilityDate: '2026-06-30',

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  fonts: {
    families: [
      { name: 'Rubik', provider: 'google', weights: [400, 500, 600, 700], subsets: ['latin', 'arabic'], global: true }
    ]
  },

  i18n: {
    baseUrl: 'https://dokio.shop',
    defaultLocale: 'ar',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: false,
    locales: [
      { code: 'ar', language: 'ar-EG', name: 'العربية', dir: 'rtl', file: 'ar.json' },
      { code: 'en', language: 'en-US', name: 'English', dir: 'ltr', file: 'en.json' }
    ]
  },

  ogImage: {
    fontSubsets: ['latin', 'arabic']
  },

  schemaOrg: {
    identity: {
      type: 'Organization',
      name: 'Dokio',
      url: 'https://dokio.shop',
      logo: '/logo.png'
    }
  }
})
