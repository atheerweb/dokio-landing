<script setup lang="ts">
/**
 * UI adapter — swap the underlying component when changing UI packages.
 * App code must use Ui* wrappers, never Nuxt UI (U*) directly.
 */
</script>

<template>
  <UApp v-bind="$attrs">
    <slot />
  </UApp>
</template>
