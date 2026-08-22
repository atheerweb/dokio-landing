<script setup lang="ts">
import { VENDOR_URL } from '~/utils/vendor'

withDefaults(defineProps<{
  size?: 'sm' | 'md' | 'lg'
  variant?: 'primary' | 'invert'
  labelKey?: 'actions.start' | 'actions.create'
  arrow?: boolean
}>(), {
  size: 'md',
  variant: 'primary',
  labelKey: 'actions.start',
  arrow: false
})

const { t } = useI18n()
</script>

<template>
  <SharedButton
    :label="t(labelKey)"
    :href="VENDOR_URL"
    :variant="variant"
    :size="size"
    :arrow="arrow"
  />
</template>
