<script setup lang="ts">
/**
 * Footer section links — vertical list under a column heading.
 */
defineProps<{
  heading: string
}>()

const { navItems, goToSection } = useNav()
</script>

<template>
  <div>
    <p class="eyebrow text-ink-soft">
      {{ heading }}
    </p>

    <nav class="mt-5 flex flex-col gap-3 text-sm">
      <a
        v-for="item in navItems"
        :key="item.id"
        :href="`#${item.id}`"
        class="w-fit text-ink-muted transition-colors hover:text-ink"
        @click.prevent="goToSection(item.id)"
      >
        {{ item.label }}
      </a>
    </nav>
  </div>
</template>
