<script setup lang="ts">
/**
 * The opening is the app's environment at poster scale: soft blue air, the
 * argument set against it, then the product rising out of the atmosphere on a
 * white surface that runs wider than the text column.
 *
 * Depth is layered the way the dashboard layers it — air, surface, product UI,
 * floating card — so the page reads as the world around the application.
 */
const { t } = useI18n()
const { goToSection } = useNav()
</script>

<template>
  <section class="relative overflow-x-clip pt-12 pb-16 sm:pt-16 lg:pt-20 lg:pb-24">
    <div class="wrap">
      <div class="max-w-2xl">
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
    </div>

    <!-- The product surface runs past the text column on both sides. -->
    <div class="wrap mt-14 sm:mt-16 lg:mt-20">
      <div
        class="rise relative lg:-mx-6"
        style="--rise-delay: 420ms"
      >
        <LandingStorefront />

        <LandingOrderToast class="absolute -bottom-8 start-3 z-10 sm:-bottom-10 sm:start-8 lg:-start-6" />

        <div
          class="rise panel absolute -top-6 end-3 z-10 hidden px-4 py-3 sm:block lg:-end-6"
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
  </section>
</template>
