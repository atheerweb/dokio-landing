<script setup lang="ts">
const { t } = useI18n()

const steps = computed(() => [
  {
    icon: 'i-lucide-user-plus',
    title: t('how.account.title'),
    description: t('how.account.description')
  },
  {
    icon: 'i-lucide-images',
    title: t('how.catalog.title'),
    description: t('how.catalog.description')
  },
  {
    icon: 'i-lucide-rocket',
    title: t('how.sell.title'),
    description: t('how.sell.description')
  }
])
</script>

<template>
  <section
    id="how"
    class="scroll-mt-24 px-4 py-24 sm:py-32"
  >
    <div class="mx-auto max-w-5xl">
      <LandingSectionHeading
        v-reveal
        :eyebrow="t('how.eyebrow')"
        :title="t('how.title')"
        :description="t('how.description')"
      />

      <ol
        v-reveal
        class="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-8"
      >
        <span
          class="connector-draw absolute inset-x-[16%] top-7 hidden h-px md:block"
          style="background-image: linear-gradient(to inline-end, transparent, rgb(1 54 167 / 0.25), transparent)"
          aria-hidden="true"
        />

        <li
          v-for="(step, index) in steps"
          :key="step.title"
          v-reveal.scale="index * 130"
          class="group relative text-center md:text-start"
        >
          <div class="flex items-center justify-center gap-3 md:justify-start">
            <span class="icon-play relative z-10 grid size-14 shrink-0 place-items-center rounded-full bg-dokio-50 text-base font-semibold text-dokio-700 ring-1 ring-dokio-100">
              {{ index + 1 }}
            </span>
            <UiIcon
              :name="step.icon"
              class="size-5 text-dokio-400 transition-colors duration-300 group-hover:text-dokio-700"
            />
          </div>

          <h3 class="mt-5 text-lg font-semibold text-[var(--ink)]">
            {{ step.title }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
            {{ step.description }}
          </p>
        </li>
      </ol>
    </div>
  </section>
</template>
