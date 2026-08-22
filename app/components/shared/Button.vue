<script setup lang="ts">
/**
 * The one button in the design system. External links render as anchors,
 * everything else as a button element.
 */
const props = withDefaults(defineProps<{
  label: string
  href?: string
  variant?: 'primary' | 'outline' | 'invert' | 'outlineInvert' | 'quiet'
  size?: 'sm' | 'md' | 'lg'
  arrow?: boolean
  icon?: string
}>(), {
  href: undefined,
  variant: 'primary',
  size: 'md',
  arrow: false,
  icon: undefined
})

const variantClass = {
  primary: 'btn-primary',
  outline: 'btn-outline',
  invert: 'btn-invert',
  outlineInvert: 'btn-outline-invert',
  quiet: 'text-ink-muted hover:text-ink hover:bg-ink/4'
} as const

const sizeClass = {
  sm: 'h-9 px-3.5 text-[0.8125rem]',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-[0.9375rem]'
} as const

const iconSize = computed(() => props.size === 'lg' ? 'size-4.5' : 'size-4')
</script>

<template>
  <component
    :is="href ? 'a' : 'button'"
    :href="href"
    :type="href ? undefined : 'button'"
    :rel="href?.startsWith('http') ? 'noopener' : undefined"
    class="btn"
    :class="[variantClass[variant], sizeClass[size]]"
  >
    <UiIcon
      v-if="icon"
      :name="icon"
      :class="[iconSize, 'shrink-0']"
    />
    {{ label }}
    <UiIcon
      v-if="arrow"
      name="i-lucide-arrow-right"
      :class="[iconSize, 'btn-arrow shrink-0']"
    />
  </component>
</template>
