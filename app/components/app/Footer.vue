<script setup lang="ts">
import { SOCIAL_LINKS } from '~/utils/social'

const { t } = useI18n()

const year = new Date().getFullYear()
</script>

<template>
  <footer class="relative z-10 px-4 pb-8 sm:px-6 sm:pb-10">
    <div class="mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-dokio-100 bg-white/75 shadow-[0_16px_40px_-28px_rgb(15_27_51_/_0.18)] backdrop-blur-xl sm:rounded-[2.25rem]">
      <div class="grid gap-10 px-6 py-10 sm:grid-cols-2 sm:px-8 sm:py-12 lg:grid-cols-4 lg:gap-8 lg:px-10">
        <div class="sm:col-span-2 lg:col-span-1">
          <AppBrandLink  />
          <p class="mt-4 max-w-xs text-sm leading-relaxed text-[var(--ink-muted)]">
            {{ t('footer.tagline') }}
          </p>
          <p class="mt-2 max-w-xs text-sm font-medium text-dokio-600">
            {{ t('footer.growth') }}
          </p>
        </div>

        <AppFooterNav :heading="t('footer.explore')" />
        <AppFooterSocials />
        <AppFooterStart />
      </div>

      <div class="flex flex-col gap-4 border-t border-dokio-100 px-6 py-5 text-sm text-[var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
        <p>
          © {{ year }} {{ t('brand') }} · {{ t('footer.rights') }} · {{ t('footer.made') }}
        </p>
        <div class="flex items-center gap-3">
          <a
            v-for="link in SOCIAL_LINKS"
            :key="link.key"
            :href="link.href"
            target="_blank"
            rel="noopener noreferrer"
            class="text-[var(--ink-muted)] transition-colors hover:text-dokio-700"
            :aria-label="t(`footer.social.${link.key}`)"
          >
            <UiIcon
              :name="link.icon"
              class="size-4"
            />
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
