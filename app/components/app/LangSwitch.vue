<script setup lang="ts">
const { locale, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const options = [
  { code: 'ar' as const, label: 'ع' },
  { code: 'en' as const, label: 'EN' }
]
</script>

<template>
  <div
    class="glass-chip relative flex rounded-full p-0.5 text-xs font-semibold"
    role="group"
    :aria-label="t('nav.language')"
  >
    <span
      class="absolute inset-y-0.5 w-[calc(50%-0.125rem)] rounded-full bg-dokio-50 shadow-sm transition-[inset-inline-start] duration-300 ease-out"
      :class="locale === 'ar' ? 'start-0.5' : 'start-1/2'"
      aria-hidden="true"
    />

    <NuxtLink
      v-for="option in options"
      :key="option.code"
      :to="switchLocalePath(option.code)"
      class="relative z-10 rounded-full px-2.5 py-1 transition-colors"
      :class="locale === option.code ? 'text-dokio-700' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'"
      :aria-current="locale === option.code ? 'true' : undefined"
    >
      {{ option.label }}
    </NuxtLink>
  </div>
</template>
