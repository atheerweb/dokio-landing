<script setup lang="ts">
withDefaults(defineProps<{
  eyebrow: string
  title: string
  description?: string
  align?: 'center' | 'start'
}>(), {
  description: undefined,
  align: 'center'
})
</script>

<template>
  <div :class="align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-xl'">
    <p class="glass-chip inline-block rounded-full px-3 py-1 text-xs font-medium text-dokio-700">
      {{ eyebrow }}
    </p>

    <h2 class="mt-5 text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
      {{ title }}
    </h2>

    <p
      v-if="description"
      class="mt-4 text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg"
    >
      {{ description }}
    </p>
  </div>
</template>
