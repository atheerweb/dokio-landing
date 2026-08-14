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
    { name: 'viewport', content: 'width=device-width, initial-scale=1' }
  ],
  noscript: [
    { innerHTML: '<style>.reveal{opacity:1;transform:none}</style>' }
  ]
})

useSeoMeta({
  title: () => t('seo.title'),
  description: () => t('seo.description'),
  ogTitle: () => t('seo.title'),
  ogDescription: () => t('seo.description'),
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
      class="relative min-h-dvh overflow-x-clip text-[var(--ink)]"
      :dir="htmlDir"
    >
      <AppBackground />
      <AppHeader />

      <UiMain class="relative z-10">
        <NuxtPage />
      </UiMain>

      <AppFooter />
    </div>
  </UiApp>
</template>
