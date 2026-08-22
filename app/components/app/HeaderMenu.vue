<script setup lang="ts">
/**
 * Collapsed header drawer body (mobile / tablet).
 */
import { VENDOR_URL } from '~/utils/vendor'

const { t } = useI18n()
</script>

<template>
  <div class="flex h-full flex-col pt-2">
    <AppHeaderNav variant="mobile" />

    <div class="mt-auto flex flex-col gap-3 pt-8 pb-4">
      <SharedStartButton
        size="lg"
        label-key="actions.create"
        arrow
        class="w-full"
      />

      <SharedButton
        :label="t('actions.login')"
        :href="VENDOR_URL"
        variant="outline"
        size="lg"
        class="w-full"
      />
    </div>
  </div>
</template>
