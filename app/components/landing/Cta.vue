<script setup lang="ts">
const { t } = useI18n()

const trusts = computed(() => [
  { icon: 'i-lucide-shield-check', label: t('cta.trusts.setup') },
  { icon: 'i-lucide-timer', label: t('cta.trusts.minutes') }
])
</script>

<template>
  <section
    id="start"
    class="scroll-mt-24 px-4 pt-8 pb-16 sm:pb-20"
  >
    <div class="mx-auto max-w-5xl">
      <div
        v-reveal
        class="relative"
      >
        <span
          class="orb orb-cta cta-breathe"
          aria-hidden="true"
        />

        <div class="cta-panel relative z-1 overflow-hidden rounded-[2.25rem] px-6 py-14 sm:px-12 sm:py-16 lg:px-16">
          <div class="relative z-1 flex flex-col items-center">
            <span class="grid size-14 place-items-center rounded-[26%] bg-white/90 shadow-[0_12px_28px_-12px_rgb(1_19_63/0.55)] ring-1 ring-white/10">
              <AppLogo
                tone="brand"
                class="size-10"
              />
            </span>

            <div class="mt-8 flex w-full max-w-3xl flex-col items-center gap-5 text-center sm:mt-10 sm:gap-6">
              <h2 class="text-balance text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]">
                <span class="block font-medium text-white/90">
                  {{ t('cta.titleLead') }}
                </span>
                <span class="mt-2 flex flex-col items-center justify-center gap-4 sm:mt-3 sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-3">
                  <span class="text-4xl font-semibold sm:text-5xl lg:text-[3.25rem] text-white/90">
                    {{ t('cta.titleAccent') }}
                  </span>
                  <SharedStartButton
                    attention
                    tone="light"
                  />
                </span>
              </h2>
            </div>

            <ul class="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-dokio-100 sm:mt-12">
              <li
                v-for="trust in trusts"
                :key="trust.label"
                class="inline-flex items-center gap-2"
              >
                <UiIcon
                  :name="trust.icon"
                  class="size-4 shrink-0 text-white"
                />
                <span>
                  {{ trust.label }}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
