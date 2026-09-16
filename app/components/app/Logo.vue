<script setup lang="ts">
withDefaults(defineProps<{
  tone?: 'brand' | 'inverse'
}>(), {
  tone: 'brand'
})
</script>

<template>
  <span
    class="inline-flex shrink-0"
    :class="tone === 'inverse' ? 'text-white' : 'text-dokio-700'"
    aria-hidden="true"
  >
    <img
      :src="'/dokio-logo.svg'"
      alt=""
      class="size-full object-contain"
    >
  </span>
</template>
