<script setup lang="ts">
withDefaults(defineProps<{
  index?: string
  eyebrow: string
  title: string
  description?: string
  align?: 'start' | 'center'
  tone?: 'ink' | 'inverse'
}>(), {
  index: undefined,
  description: undefined,
  align: 'start',
  tone: 'ink'
})
</script>

<template>
  <div :class="align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'">
    <div
      class="flex"
      :class="align === 'center' ? 'justify-center' : ''"
    >
      <span
        class="chip"
        :class="tone === 'inverse' ? 'bg-white/12! text-white! shadow-[inset_0_0_0_1px_rgb(255_255_255_/_0.18)]!' : ''"
      >
        <span
          v-if="index"
          class="eyebrow-latin opacity-60"
        >
          {{ index }}
        </span>
        {{ eyebrow }}
      </span>
    </div>

    <h2
      class="display-sm mt-6 text-[1.75rem] sm:text-[2.125rem] lg:text-[2.5rem]"
      :class="tone === 'inverse' ? 'text-white!' : ''"
    >
      {{ title }}
    </h2>

    <p
      v-if="description"
      class="lede mt-5 max-w-xl text-base sm:text-[1.0625rem]"
      :class="[
        tone === 'inverse' ? 'text-white/70' : '',
        align === 'center' ? 'mx-auto' : ''
      ]"
    >
      {{ description }}
    </p>
  </div>
</template>
