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
        { rel: 'icon', type: 'image/svg+xml', href: '/dokio-logo.svg' }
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
      { name: 'Geist', provider: 'google', weights: [400, 500, 600, 700], subsets: ['latin'], global: true },
      { name: 'Geist Mono', provider: 'google', weights: [400, 500], subsets: ['latin'], global: true },
      { name: 'Cairo', provider: 'google', weights: [400, 500, 600, 700], subsets: ['arabic', 'latin'], global: true },
      { name: 'Rubik', provider: 'google', weights: [400, 500, 600, 700], subsets: ['arabic', 'latin'], global: true }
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
      logo: '/dokio-logo.svg'
    }
  },

  scripts: {
    registry: {
      googleAnalytics: {
        id: 'G-KBZGLMKZXW',
        trigger: 'onNuxtReady'
      }
    }
  }
})
