<script setup lang="ts">
/**
 * Frame for every piece of product UI on the page.
 *
 * `app` chrome is the merchant dashboard, `browser` is the customer-facing
 * storefront. The contents are illustrative, so the whole frame is hidden from
 * assistive tech and a caption carries the meaning instead.
 */
withDefaults(defineProps<{
  chrome?: 'app' | 'browser' | 'none'
  label?: string
  url?: string
  elevated?: boolean
}>(), {
  chrome: 'none',
  label: undefined,
  url: undefined,
  elevated: false
})

const { locale } = useI18n()

const dir = computed(() => locale.value === 'ar' ? 'rtl' : 'ltr')
</script>

<template>
  <div
    class="panel overflow-hidden"
    :class="elevated ? 'panel-hero' : ''"
    :dir="dir"
    aria-hidden="true"
  >
    <div
      v-if="chrome === 'browser'"
      class="flex items-center gap-2.5 border-b border-line bg-canvas px-3 py-2.5"
    >
      <span class="flex gap-1.5">
        <span class="size-2.5 rounded-full bg-line-strong" />
        <span class="size-2.5 rounded-full bg-line-strong" />
        <span class="size-2.5 rounded-full bg-line-strong" />
      </span>
      <span
        v-if="url"
        class="num mx-auto flex items-center gap-1.5 rounded-md bg-paper px-2.5 py-1 text-[0.6875rem] text-ink-soft ring-1 ring-line"
        dir="ltr"
      >
        <UiIcon
          name="i-lucide-lock"
          class="size-2.5"
        />
        {{ url }}
      </span>
    </div>

    <div
      v-else-if="chrome === 'app'"
      class="flex items-center gap-2 border-b border-line px-3 py-2.5"
    >
      <AppLogo class="size-4" />
      <p
        v-if="label"
        class="truncate text-xs font-medium text-ink"
      >
        {{ label }}
      </p>
    </div>

    <slot />
  </div>
</template>
