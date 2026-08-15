<script setup lang="ts">
/**
 * Footer section links — vertical list under a column heading.
 */
withDefaults(defineProps<{
  heading: string
}>(), {})

const { navItems, goToSection } = useNav()
</script>

<template>
  <div>
    <p class="text-sm font-semibold text-[var(--ink)]">
      {{ heading }}
    </p>
    <nav class="mt-4 flex flex-col gap-2.5 text-sm">
      <a
        v-for="item in navItems"
        :key="item.id"
        :href="`#${item.id}`"
        class="text-[var(--ink-muted)] transition-colors hover:text-dokio-700"
        @click.prevent="goToSection(item.id)"
      >
        {{ item.label }}
      </a>
    </nav>
  </div>
</template>
