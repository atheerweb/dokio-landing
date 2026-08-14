<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section class="relative px-4 pt-14 pb-20 sm:pt-20 sm:pb-28">
    <div class="mx-auto flex max-w-6xl flex-col items-center gap-14 lg:flex-row lg:gap-16">
      <div class="w-full text-center lg:w-auto lg:flex-1 lg:text-start">
        <p class="glass-chip rise inline-flex items-center gap-2 rounded-full py-1 pe-3 ps-1.5 text-xs font-medium text-white/85">
          <AppLogo class="size-5" />
          {{ t('hero.eyebrow') }}
        </p>

        <h1
          class="rise mt-6 text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl lg:leading-[1.1]"
          style="--rise-delay: 90ms"
        >
          <span class="block">
            {{ t('hero.headline') }}
          </span>
          <span class="mt-1 block bg-gradient-to-b from-white to-dokio-200 bg-clip-text pb-1 text-transparent">
            {{ t('hero.headlineAccent') }}
          </span>
        </h1>

        <p
          class="rise mx-auto mt-5 max-w-md text-base leading-relaxed text-white/85 sm:text-lg lg:mx-0"
          style="--rise-delay: 180ms"
        >
          {{ t('hero.sub') }}
        </p>

        <div
          class="rise mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          style="--rise-delay: 270ms"
        >
          <StartButton />

          <UButton
            :label="t('hero.secondary')"
            to="#features"
            trailing-icon="i-lucide-chevron-down"
            size="xl"
            color="neutral"
            variant="ghost"
            class="rounded-full px-5 font-medium text-white/80 hover:bg-white/10 hover:text-white"
          />
        </div>
      </div>

      <div
        class="rise relative w-full lg:w-auto lg:flex-[1.1]"
        style="--rise-delay: 360ms"
      >
        <span
          class="orb orb-hero"
          aria-hidden="true"
        />

        <DashboardMockup class="float mockup-tilt relative block" />
      </div>
    </div>
  </section>
</template>
