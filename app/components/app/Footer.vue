<script setup lang="ts">
import { SOCIAL_LINKS } from '~/utils/social'

const { t } = useI18n()

const year = new Date().getFullYear()
</script>

<template>
  <footer class="relative z-10 border-t border-line bg-canvas">
    <div class="wrap">
      <div class="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div class="lg:col-span-5">
          <AppBrandLink />
          <p class="lede mt-5 max-w-xs text-sm">
            {{ t('footer.tagline') }}
          </p>

          <SharedStartButton
            class="mt-7"
            label-key="actions.create"
            arrow
          />
        </div>

        <AppFooterNav
          class="lg:col-span-3 lg:col-start-8"
          :heading="t('footer.explore')"
        />
        <AppFooterSocials class="lg:col-span-2" />
      </div>

      <!-- Oversized mark closes the page the way a masthead opens a magazine. -->
      <div
        class="relative flex items-end justify-center overflow-hidden pt-4"
        aria-hidden="true"
      >
        <span class="translate-y-6 opacity-[0.07] sm:translate-y-8 lg:translate-y-10">
          <AppLogo class="size-24 sm:size-32 lg:size-40" />
        </span>
      </div>

      <div class="flex flex-col gap-4 border-t border-line py-6 text-[0.8125rem] text-ink-soft sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {{ year }} {{ t('brand') }} — {{ t('footer.rights') }} — {{ t('footer.made') }}
        </p>

        <div class="flex items-center gap-4">
          <a
            v-for="link in SOCIAL_LINKS"
            :key="link.key"
            :href="link.href"
            target="_blank"
            rel="noopener noreferrer"
            class="transition-colors hover:text-ink"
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
