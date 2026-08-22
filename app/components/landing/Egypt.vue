<script setup lang="ts">
/**
 * The positioning argument, set on the app's navy gradient card so the page
 * gains contrast without going dark. Type and rules only — no product UI
 * competing for attention here.
 */
const { t } = useI18n()

const points = computed(() => [
  { key: 'arabic', index: '01' },
  { key: 'money', index: '02' },
  { key: 'logistics', index: '03' }
])
</script>

<template>
  <section
    id="egypt"
    class="scroll-mt-16 py-8 sm:py-12 lg:py-16"
  >
    <div class="wrap">
      <div class="card-navy relative overflow-hidden rounded-[var(--radius-shell)] px-5 py-16 text-white shadow-[var(--shadow-hero)] sm:px-10 sm:py-20 lg:px-12 lg:py-24">
        <div class="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(42rem_20rem_at_78%_-4rem,rgb(91_135_227_/_0.35),transparent_70%)]" />

        <div class="relative">
          <LandingSectionHeading
            v-reveal
            tone="inverse"
            :eyebrow="t('egypt.eyebrow')"
            :title="t('egypt.title')"
            :description="t('egypt.description')"
          />

          <ul class="mt-14 grid gap-4 sm:mt-20 sm:grid-cols-3 sm:gap-5">
            <li
              v-for="(point, index) in points"
              :key="point.key"
              v-reveal="index * 110"
              class="rounded-[var(--radius-panel)] bg-white/[0.07] p-6 shadow-[inset_0_0_0_1px_rgb(255_255_255_/_0.1)] sm:p-8"
            >
              <span class="eyebrow eyebrow-latin text-dokio-300">
                {{ point.index }}
              </span>

              <h3 class="mt-6 text-[1.0625rem] font-medium text-white">
                {{ t(`egypt.${point.key}.title`) }}
              </h3>
              <p class="lede mt-3 text-sm text-white/70">
                {{ t(`egypt.${point.key}.description`) }}
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
