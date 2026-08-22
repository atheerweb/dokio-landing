<script setup lang="ts">
/**
 * UI adapter — swap the underlying component when changing UI packages.
 */
defineProps<{
  name: string
}>()
</script>

<template>
  <UIcon
    :name="name"
    v-bind="$attrs"
  />
</template>
