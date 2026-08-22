<script setup lang="ts">
const { t } = useI18n()

const points = computed(() => [
  { key: 'overview', icon: 'i-lucide-gauge' },
  { key: 'control', icon: 'i-lucide-sliders-horizontal' },
  { key: 'insight', icon: 'i-lucide-chart-no-axes-column' }
])
</script>

<template>
  <section
    id="platform"
    class="scroll-mt-16 overflow-x-clip py-8 sm:py-12 lg:py-16"
  >
    <!-- A pocket of denser blue air; every product surface inside it is white. -->
    <div class="wrap">
      <div class="atmos overflow-hidden rounded-[var(--radius-shell)] border border-line px-5 py-16 sm:px-10 sm:py-20 lg:px-12 lg:py-24">
        <div class="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <LandingSectionHeading
            v-reveal
            class="lg:col-span-6"
            :eyebrow="t('platform.eyebrow')"
            :title="t('platform.title')"
            :description="t('platform.description')"
          />

          <ul class="grid gap-8 sm:grid-cols-3 lg:col-span-5 lg:col-start-8 lg:grid-cols-1 lg:gap-7 lg:self-end">
            <li
              v-for="(point, index) in points"
              :key="point.key"
              v-reveal="index * 90"
              class="border-t border-line-strong/70 pt-4"
            >
              <div class="flex items-center gap-2.5">
                <UiIcon
                  :name="point.icon"
                  class="size-4 shrink-0 text-dokio-700"
                />
                <h3 class="text-[0.9375rem] font-medium text-ink">
                  {{ t(`platform.${point.key}.title`) }}
                </h3>
              </div>
              <p class="lede mt-2 text-sm">
                {{ t(`platform.${point.key}.description`) }}
              </p>
            </li>
          </ul>
        </div>

        <div
          v-reveal.scale
          class="mt-14 lg:mt-20"
        >
          <LandingDashboard />
        </div>

        <div class="mt-20 grid items-center gap-12 border-t border-line-strong/70 pt-16 lg:mt-28 lg:grid-cols-12 lg:gap-8 lg:pt-20">
          <div
            v-reveal
            class="lg:col-span-5"
          >
            <p class="eyebrow text-dokio-700">
              {{ t('platform.mobile.eyebrow') }}
            </p>
            <h3 class="display-sm mt-5 text-[1.625rem] sm:text-[2rem]">
              {{ t('platform.mobile.title') }}
            </h3>
            <p class="lede mt-4 max-w-md text-base">
              {{ t('platform.mobile.description') }}
            </p>
          </div>

          <div
            v-reveal.scale="120"
            class="lg:col-span-6 lg:col-start-7"
          >
            <LandingMobileAdmin />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
