<script setup lang="ts">
import { VENDOR_URL } from '~/utils/vendor'

const props = withDefaults(defineProps<{
  size?: 'md' | 'xl'
  attention?: boolean
}>(), {
  size: 'xl',
  attention: false
})

const { t } = useI18n()

const sizeClass = computed(() =>
  props.size === 'md'
    ? 'gap-1.5 px-4 py-2 text-sm'
    : 'gap-2 px-7 py-3 text-base'
)
</script>

<template>
  <a
    :href="VENDOR_URL"
    class="glass-cta group inline-flex shrink-0 items-center justify-center rounded-full font-semibold text-white"
    :class="[sizeClass, attention ? 'cta-attention' : '']"
  >
    {{ t('cta.button') }}
    <UIcon
      name="i-lucide-arrow-right"
      class="rtl:-scale-x-100 transition-transform duration-300 ltr:group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
      :class="size === 'md' ? 'size-4' : 'size-5'"
    />
  </a>
</template>
