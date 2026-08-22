<script setup lang="ts">
/**
 * Home link with mark + wordmark — header chrome and footer band.
 */
withDefaults(defineProps<{
  size?: 'sm' | 'md'
  tone?: 'brand' | 'inverse'
}>(), {
  size: 'md',
  tone: 'brand'
})

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <NuxtLink
    :to="localePath('/')"
    class="flex min-w-0 items-center gap-2.5"
  >
    <AppLogo
      :tone="tone"
      :class="size === 'sm' ? 'size-6' : 'size-8'"
    />
    <span
      class="font-semibold tracking-tight"
      :class="[
        size === 'sm' ? 'text-[1.0625rem]' : 'text-xl',
        tone === 'inverse' ? 'text-white' : 'text-ink'
      ]"
    >
      {{ t('brand') }}
    </span>
  </NuxtLink>
</template>
