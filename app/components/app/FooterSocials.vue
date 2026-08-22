<script setup lang="ts">
/**
 * Socials column — external profile links with an external-link affordance.
 */
import { SOCIAL_LINKS } from '~/utils/social'

const { t } = useI18n()
</script>

<template>
  <div>
    <p class="eyebrow text-ink-soft">
      {{ t('footer.socials') }}
    </p>

    <nav class="mt-5 flex flex-col gap-3 text-sm">
      <a
        v-for="link in SOCIAL_LINKS"
        :key="link.key"
        :href="link.href"
        target="_blank"
        rel="noopener noreferrer"
        class="group inline-flex w-fit items-center gap-1.5 text-ink-muted transition-colors hover:text-ink"
      >
        {{ t(`footer.social.${link.key}`) }}
        <UiIcon
          name="i-lucide-arrow-up-right"
          class="size-3.5 shrink-0 text-ink-soft transition-transform duration-300 group-hover:-translate-y-0.5 rtl:-scale-x-100"
        />
      </a>
    </nav>
  </div>
</template>
