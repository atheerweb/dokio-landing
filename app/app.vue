<script setup lang="ts">
import { VENDOR_URL } from '~/utils/vendor'

const { t, locale } = useI18n()

const htmlDir = computed(() => locale.value === 'ar' ? 'rtl' : 'ltr')
const htmlLang = computed(() => locale.value === 'ar' ? 'ar-EG' : 'en-US')

useHead({
  htmlAttrs: {
    class: 'light',
    lang: htmlLang,
    dir: htmlDir
  },
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'theme-color', content: '#eff4fc' }
  ],
  noscript: [
    { innerHTML: '<style>.reveal,.reveal-scale,.journey-panel{opacity:1;transform:none}</style>' }
  ]
})

useSeoMeta({
  title: () => t('seo.title'),
  description: () => t('seo.description'),
  ogTitle: () => t('seo.title'),
  ogDescription: () => t('seo.description'),
  ogLocale: () => locale.value === 'ar' ? 'ar_EG' : 'en_US',
  twitterCard: 'summary_large_image'
})

defineOgImage('Dokio.takumi', {
  title: () => t('seo.title'),
  description: () => t('seo.description'),
  brand: () => t('brand'),
  dir: () => htmlDir.value
})

useSchemaOrg([
  defineSoftwareApp({
    name: t('brand'),
    description: t('seo.description'),
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: 'https://dokio.shop',
    offers: {
      url: VENDOR_URL
    }
  })
])
</script>

<template>
  <UiApp :dir="htmlDir">
    <div
      class="relative min-h-dvh overflow-x-clip bg-canvas text-ink"
      :dir="htmlDir"
    >
      <a
        href="#main"
        class="btn btn-primary sr-only h-10 px-4 text-sm focus:not-sr-only focus:absolute focus:top-3 focus:start-3 focus:z-100"
      >
        {{ t('nav.skip') }}
      </a>

      <AppBackground />
      <AppHeader />

      <UiMain
        id="main"
        class="relative z-10"
      >
        <NuxtPage />
      </UiMain>

      <AppFooter />
    </div>
  </UiApp>
</template>
