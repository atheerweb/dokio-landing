<script setup lang="ts">
/**
 * Asymmetric opening: the argument on one side, a working storefront on the
 * other that runs past `.wrap` so the product sits outside the page's
 * whitespace — the same composition as before, in the dashboard's air.
 */
const { t } = useI18n()
const { goToSection } = useNav()
</script>

<template>
  <section class="relative overflow-x-clip pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-24">
    <div class="wrap">
      <div class="grid items-center gap-14 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-10">
        <div class="max-w-xl">
          <span
            class="rise chip"
            style="--rise-delay: 0ms"
          >
            <span class="live-dot size-1.5 rounded-full bg-dokio-600" />
            {{ t('hero.eyebrow') }}
          </span>

          <h1
            class="rise display mt-7 text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem]"
            style="--rise-delay: 80ms"
          >
            {{ t('hero.line1') }}
            <span class="block text-dokio-700">{{ t('hero.line2') }}</span>
          </h1>

          <p
            class="rise lede mt-6 max-w-lg text-base sm:text-[1.0625rem]"
            style="--rise-delay: 160ms"
          >
            {{ t('hero.sub') }}
          </p>

          <div
            class="rise mt-8 flex flex-wrap items-center gap-3"
            style="--rise-delay: 240ms"
          >
            <SharedStartButton
              size="lg"
              arrow
            />

            <SharedButton
              :label="t('actions.explore')"
              variant="outline"
              size="lg"
              @click="goToSection('journey')"
            />
          </div>

          <p
            class="rise mt-5 text-[0.8125rem] text-ink-soft"
            style="--rise-delay: 300ms"
          >
            {{ t('hero.note') }}
          </p>
        </div>

        <!-- Bleeds past the container on large screens; contained on mobile. -->
        <div
          class="rise relative lg:-me-[calc((100vw-min(100vw,80rem))/2+2.5rem)]"
          style="--rise-delay: 360ms"
        >
          <LandingStorefront />

          <LandingOrderToast class="absolute -bottom-10 start-3 z-10 sm:-bottom-11 sm:start-6 lg:-start-8" />

          <div
            class="rise panel absolute -top-6 end-3 z-10 hidden px-4 py-3 sm:block lg:-end-2"
            style="--rise-delay: 1250ms"
            aria-hidden="true"
          >
            <p class="text-[0.625rem] font-medium text-ink-soft">
              {{ t('hero.metric') }}
            </p>
            <p class="num mt-1 text-lg font-semibold text-ink">
              4,820 <span class="text-[0.6875rem] font-normal text-ink-soft">{{ t('demo.currency') }}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
