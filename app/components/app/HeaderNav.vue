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
      ? 'hidden items-center gap-1 lg:flex'
      : 'flex flex-col gap-1'"
  >
    <a
      v-for="item in navItems"
      :key="item.id"
      :href="`#${item.id}`"
      class="transition-colors"
      :class="variant === 'desktop'
        ? [
            'rounded-full px-3 py-1.5 text-sm font-medium',
            activeSection === item.id
              ? 'bg-dokio-50 text-dokio-700'
              : 'text-[var(--ink-muted)] hover:bg-dokio-50/70 hover:text-[var(--ink)]'
          ]
        : [
            'rounded-xl px-3 py-2.5 text-base',
            activeSection === item.id
              ? 'bg-dokio-50 text-dokio-700'
              : 'text-[var(--ink-muted)] hover:bg-dokio-50/70 hover:text-[var(--ink)]'
          ]"
      @click.prevent="goToSection(item.id)"
    >
      {{ item.label }}
    </a>
  </nav>
</template>
