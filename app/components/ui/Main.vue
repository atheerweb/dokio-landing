<script setup lang="ts">
/**
 * UI adapter — swap the underlying component when changing UI packages.
 */
</script>

<template>
  <UMain v-bind="$attrs">
    <slot />
  </UMain>
</template>
