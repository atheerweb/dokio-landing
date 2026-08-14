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
    <!-- Thumb uses inset-inline-start so it follows dir without translate-x. -->
    <span
      class="absolute inset-y-0.5 w-[calc(50%-0.125rem)] rounded-full bg-white/25 shadow-[inset_0_1px_0_rgb(255_255_255_/_0.4)] transition-[inset-inline-start] duration-300 ease-out"
      :class="locale === 'ar' ? 'start-0.5' : 'start-1/2'"
      aria-hidden="true"
    />

    <NuxtLink
      v-for="option in options"
      :key="option.code"
      :to="switchLocalePath(option.code)"
      class="relative z-10 rounded-full px-2.5 py-1 transition-colors"
      :class="locale === option.code ? 'text-white' : 'text-white/65 hover:text-white'"
      :aria-current="locale === option.code ? 'true' : undefined"
    >
      {{ option.label }}
    </NuxtLink>
  </div>
</template>
