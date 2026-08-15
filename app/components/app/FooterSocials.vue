<script setup lang="ts">
/**
 * Socials column — external profile links with external-link affordance.
 */
import { SOCIAL_LINKS } from '~/utils/social'

const { t, localeProperties } = useI18n()

const externalIcon = computed(() =>
  localeProperties.value.dir === 'rtl'
    ? 'i-lucide-arrow-up-left'
    : 'i-lucide-arrow-up-right'
)
</script>

<template>
  <div>
    <p class="text-sm font-semibold text-[var(--ink)]">
      {{ t('footer.socials') }}
    </p>
    <nav class="mt-4 flex flex-col gap-2.5 text-sm">
      <a
        v-for="link in SOCIAL_LINKS"
        :key="link.key"
        :href="link.href"
        target="_blank"
        rel="noopener noreferrer"
        class="inline-flex items-center gap-1 text-[var(--ink-muted)] transition-colors hover:text-dokio-700"
      >
        {{ t(`footer.social.${link.key}`) }}
        <UiIcon
          :name="externalIcon"
          class="size-3.5 shrink-0"
        />
      </a>
    </nav>
  </div>
</template>
