<script setup lang="ts">
const { t } = useI18n()

const points = computed(() => [
  {
    icon: 'i-lucide-gauge',
    title: t('showcase.overview.title'),
    description: t('showcase.overview.description')
  },
  {
    icon: 'i-lucide-sliders-horizontal',
    title: t('showcase.control.title'),
    description: t('showcase.control.description')
  },
  {
    icon: 'i-lucide-smartphone',
    title: t('showcase.mobile.title'),
    description: t('showcase.mobile.description')
  }
])
</script>

<template>
  <section
    id="showcase"
    class="scroll-mt-24 px-4 py-24 sm:py-32"
  >
    <div class="mx-auto max-w-6xl">
      <div
        v-reveal
        class="relative"
      >
        <span
          class="orb orb-showcase"
          aria-hidden="true"
        />

        <div class="relative flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-16">
          <LandingDashboardMockup
            variant="storefront"
            class="block w-full lg:flex-[1.05]"
          />

          <div class="w-full lg:flex-1">
            <LandingSectionHeading
              :eyebrow="t('showcase.eyebrow')"
              :title="t('showcase.title')"
              :description="t('showcase.description')"
              align="start"
            />

            <ul class="mt-10 space-y-5">
              <li
                v-for="(point, index) in points"
                :key="point.title"
                v-reveal="120 + index * 110"
                class="group flex gap-4"
              >
                <span class="grid size-11 shrink-0 place-items-center rounded-2xl bg-dokio-50 text-dokio-700 icon-play">
                  <UiIcon
                    :name="point.icon"
                    class="size-5"
                  />
                </span>

                <div class="min-w-0">
                  <h3 class="font-semibold text-[var(--ink)]">
                    {{ point.title }}
                  </h3>
                  <p class="mt-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {{ point.description }}
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
