<script setup lang="ts">
import { VENDOR_URL } from '~/utils/vendor'

const { t } = useI18n()
</script>

<template>
  <section
    id="start"
    class="scroll-mt-16 pt-8 pb-20 sm:pt-12 sm:pb-28 lg:pt-16 lg:pb-32"
  >
    <div class="wrap">
      <div class="card-cobalt relative overflow-hidden rounded-[var(--radius-shell)] px-5 py-20 text-white shadow-[var(--shadow-hero)] sm:px-10 sm:py-28 lg:px-12 lg:py-32">
        <!-- The mark at poster scale, cropped by the card. -->
        <span
          class="pointer-events-none absolute -bottom-24 -end-16 opacity-[0.09] sm:-bottom-32 sm:-end-10"
          aria-hidden="true"
        >
          <AppLogo
            tone="inverse"
            class="size-72 sm:size-96 lg:size-[30rem]"
          />
        </span>

        <div
          v-reveal
          class="relative max-w-2xl"
        >
          <span class="chip bg-white/12! text-white! shadow-[inset_0_0_0_1px_rgb(255_255_255_/_0.18)]!">
            {{ t('cta.eyebrow') }}
          </span>

          <h2 class="display mt-7 text-[2.25rem] text-white/65! sm:text-[3rem] lg:text-[3.5rem]">
            {{ t('cta.title') }}
            <span class="block text-white">{{ t('cta.titleAccent') }}</span>
          </h2>

          <p class="lede mt-7 max-w-md text-base text-white/75 sm:text-[1.0625rem]">
            {{ t('cta.description') }}
          </p>

          <div class="mt-10 flex flex-wrap items-center gap-3">
            <SharedStartButton
              size="lg"
              variant="invert"
              label-key="actions.create"
              arrow
            />

            <SharedButton
              :label="t('actions.login')"
              :href="VENDOR_URL"
              variant="outlineInvert"
              size="lg"
            />
          </div>

          <p class="mt-6 text-[0.8125rem] text-white/75">
            {{ t('cta.note') }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
