<script setup lang="ts">
/**
 * The spine of the page. On large screens the argument scrolls while the
 * product stays put and changes underneath it; on small screens each step
 * simply carries its own panel.
 */
import PanelSetup from '~/components/landing/PanelSetup.vue'
import PanelCatalog from '~/components/landing/PanelCatalog.vue'
import PanelTheme from '~/components/landing/PanelTheme.vue'
import PanelCheckout from '~/components/landing/PanelCheckout.vue'
import PanelOrders from '~/components/landing/PanelOrders.vue'

const { t } = useI18n()

const steps = computed(() => [
  { key: 'idea', index: '01', panel: PanelSetup },
  { key: 'build', index: '02', panel: PanelCatalog },
  { key: 'brand', index: '03', panel: PanelTheme },
  { key: 'sell', index: '04', panel: PanelCheckout },
  { key: 'grow', index: '05', panel: PanelOrders }
])

const active = ref(0)
const stepEls = ref<HTMLElement[]>([])

let observer: IntersectionObserver | undefined

onMounted(() => {
  // A zero-height band at the viewport's middle: whichever step crosses it wins.
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) {
        continue
      }

      const index = stepEls.value.indexOf(entry.target as HTMLElement)
      if (index !== -1) {
        active.value = index
      }
    }
  }, { rootMargin: '-50% 0px -50% 0px' })

  for (const el of stepEls.value) {
    observer.observe(el)
  }
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <section
    id="journey"
    class="scroll-mt-16 pt-20 pb-10 sm:pt-28 sm:pb-14 lg:pt-36 lg:pb-16"
  >
    <div class="wrap">
      <LandingSectionHeading
        v-reveal
        :eyebrow="t('journey.eyebrow')"
        :title="t('journey.title')"
        :description="t('journey.description')"
      />

      <div class="mt-14 grid gap-x-16 lg:mt-24 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
        <div>
          <div
            v-for="(step, index) in steps"
            :key="step.key"
            ref="stepEls"
            class="border-s-2 py-12 ps-6 transition-colors duration-500 sm:ps-8 lg:flex lg:min-h-[72vh] lg:flex-col lg:justify-center lg:py-0 lg:ps-10"
            :class="active === index ? 'border-dokio-700' : 'border-line'"
          >
            <div class="flex items-center gap-3">
              <span
                class="eyebrow eyebrow-latin transition-colors duration-500"
                :class="active === index ? 'text-dokio-700' : 'text-ink-soft'"
              >
                {{ step.index }}
              </span>
              <span class="eyebrow text-ink-soft">
                {{ t(`journey.${step.key}.label`) }}
              </span>
            </div>

            <h3 class="display-sm mt-5 text-[1.5rem] sm:text-[1.875rem] lg:text-[2rem]">
              {{ t(`journey.${step.key}.title`) }}
            </h3>

            <p class="lede mt-4 max-w-md text-[0.9375rem] sm:text-base">
              {{ t(`journey.${step.key}.description`) }}
            </p>

            <div class="mt-8 lg:hidden">
              <component :is="step.panel" />
            </div>
          </div>
        </div>

        <div class="hidden lg:block">
          <div class="sticky top-24 flex min-h-[calc(100vh-8rem)] items-center">
            <div class="grid w-full items-center">
              <div
                v-for="(step, index) in steps"
                :key="step.key"
                class="journey-panel col-start-1 row-start-1"
                :data-active="active === index"
              >
                <p class="eyebrow mb-3 text-ink-soft">
                  {{ t(`journey.${step.key}.caption`) }}
                </p>
                <component :is="step.panel" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
