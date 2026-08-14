<script setup lang="ts">
/**
 * Home link with mark + brand name — used in the sticky header and can be reused in chrome.
 */
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <NuxtLink
    :to="localePath('/')"
    class="flex min-w-0 items-center gap-2.5"
  >
    <AppLogo class="size-12 bg-dokio-700 p-1 rounded-lg" tone="inverse" />
    <span class="text-2xl font-semibold tracking-tight text-ink">
      {{ t('brand') }}
    </span>
  </NuxtLink>
</template>
