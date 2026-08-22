<script setup lang="ts">
/**
 * Shows the language you can switch to, not the one you are already reading.
 */
const { locale, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const other = computed(() => locale.value === 'ar'
  ? { code: 'en' as const, label: 'EN' }
  : { code: 'ar' as const, label: 'ع' })
</script>

<template>
  <NuxtLink
    :to="switchLocalePath(other.code)"
    class="grid size-9 place-items-center rounded-[var(--radius-ctl)] border border-line-strong text-[0.8125rem] font-medium text-ink-muted transition-colors hover:border-ink hover:text-ink"
    :aria-label="t('nav.language')"
  >
    {{ other.label }}
  </NuxtLink>
</template>
