<script setup lang="ts">
/**
 * Header trailing chrome: primary CTA + language switch.
 */
</script>

<template>
  <div class="flex items-center justify-end gap-1.5">
    <SharedStartButton
      size="md"
      class="hidden sm:inline-flex"
    />
    <AppLangSwitch />
  </div>
</template>
