<script setup lang="ts">
/**
 * The supplied mark is white line art on the brand blue, so it is presented as
 * a deliberate app-icon tile. Purely decorative: every usage sits beside the
 * brand name in text.
 */
</script>

<template>
  <span
    class="relative inline-flex shrink-0 overflow-hidden rounded-[28%] ring-1 ring-dokio-100 shadow-[0_8px_24px_-8px_rgb(1_54_167_/_0.35)]"
    aria-hidden="true"
  >
    <img
      src="/logo.png"
      alt=""
      class="size-full object-cover"
    >
    <span class="pointer-events-none absolute inset-0 bg-gradient-to-br rtl:bg-gradient-to-bl from-white/25 via-transparent to-transparent" />
  </span>
</template>
