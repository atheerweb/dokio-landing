<script setup lang="ts">
const { t, locale } = useI18n()

const htmlDir = computed(() => locale.value === 'ar' ? 'rtl' : 'ltr')
const htmlLang = computed(() => locale.value === 'ar' ? 'ar-EG' : 'en-US')

useHead({
  htmlAttrs: {
    class: 'dark',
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
  ogImage: '/logo.png',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <UApp :dir="htmlDir">
    <div
      class="relative min-h-dvh text-white"
      :dir="htmlDir"
    >
      <AppBackground />
      <AppHeader />

      <UMain class="relative z-10">
        <NuxtPage />
      </UMain>

      <AppFooter />
    </div>
  </UApp>
</template>
