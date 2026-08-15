<script setup lang="ts">
/**
 * Home link with mark + brand name — header chrome and footer band.
 */
withDefaults(defineProps<{
  size?: 'sm' | 'md'
}>(), {
  size: 'md'
})

const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <NuxtLink
    :to="localePath('/')"
    class="flex min-w-0 items-center"
    :class="size === 'sm' ? 'gap-2' : 'gap-2.5'"
  >
    <AppLogo
      tone="inverse"
      :class="size === 'sm'
        ? 'size-8 rounded-lg bg-dokio-700 p-1'
        : 'size-12 rounded-lg bg-dokio-700 p-1'"
    />
    <span
      class="font-semibold tracking-tight text-[var(--ink)]"
      :class="size === 'sm' ? 'text-base' : 'text-2xl'"
    >
      {{ t('brand') }}
    </span>
  </NuxtLink>
</template>
