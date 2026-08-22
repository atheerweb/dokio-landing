<script setup lang="ts">
/**
 * Header trailing chrome: language, log in, and the primary conversion.
 */
import { VENDOR_URL } from '~/utils/vendor'

const { t } = useI18n()
</script>

<template>
  <div class="flex items-center gap-2">
    <AppLangSwitch />

    <a
      :href="VENDOR_URL"
      rel="noopener"
      class="hidden px-1 text-sm text-ink-muted transition-colors hover:text-ink sm:block"
    >
      {{ t('actions.login') }}
    </a>

    <SharedStartButton size="sm" />
  </div>
</template>
