<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'desktop' | 'mobile'
}>(), {
  variant: 'desktop'
})

const { navItems, activeSection, goToSection } = useNav()
</script>

<template>
  <nav
    :class="variant === 'desktop'
      ? 'hidden items-center gap-8 lg:flex'
      : 'flex flex-col'"
  >
    <a
      v-for="item in navItems"
      :key="item.id"
      :href="`#${item.id}`"
      class="group relative transition-colors"
      :class="variant === 'desktop'
        ? [
          'py-1 text-sm',
          activeSection === item.id ? 'text-ink' : 'text-ink-muted hover:text-ink'
        ]
        : [
          'flex items-center justify-between border-b border-line py-4 text-lg font-medium',
          activeSection === item.id ? 'text-ink' : 'text-ink-muted'
        ]"
      @click.prevent="goToSection(item.id)"
    >
      {{ item.label }}

      <span
        v-if="variant === 'desktop'"
        class="absolute inset-x-0 -bottom-0.5 h-px origin-left bg-dokio-700 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] rtl:origin-right"
        :class="activeSection === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'"
        aria-hidden="true"
      />

      <UiIcon
        v-else
        name="i-lucide-arrow-up-right"
        class="size-4 text-ink-soft rtl:-scale-x-100"
      />
    </a>
  </nav>
</template>
