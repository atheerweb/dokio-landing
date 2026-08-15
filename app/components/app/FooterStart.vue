<script setup lang="ts">
/**
 * Footer “get started” column — replaces a newsletter when there is no list signup.
 */
const { t } = useI18n()
</script>

<template>
  <div>
    <p class="text-sm font-semibold text-[var(--ink)]">
      {{ t('footer.start.title') }}
    </p>
    <p class="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
      {{ t('footer.start.description') }}
    </p>
    <div class="mt-5">
      <SharedStartButton size="md" />
    </div>
  </div>
</template>
