<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section class="relative px-4 pt-14 pb-20 sm:pt-20 sm:pb-28">
    <div class="mx-auto flex max-w-6xl flex-col items-center gap-14 lg:flex-row lg:gap-16">
      <div class="w-full text-center lg:w-auto lg:flex-1 lg:text-start">
        <p class="glass-chip rise inline-flex items-center gap-2 rounded-full py-1 pe-3 ps-1.5 text-xs font-medium text-dokio-700">
          <AppLogo class="size-5" />
          {{ t('hero.eyebrow') }}
        </p>

        <h1
          class="rise mt-6 text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl lg:text-6xl lg:leading-[1.1]"
          style="--rise-delay: 90ms"
        >
          <span class="block">
            {{ t('hero.headline') }}
          </span>
          <span class="text-flow mt-1 block bg-clip-text pb-1 text-transparent">
            {{ t('hero.headlineAccent') }}
          </span>
        </h1>

        <p
          class="rise mx-auto mt-5 max-w-md text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg lg:mx-0"
          style="--rise-delay: 180ms"
        >
          {{ t('hero.sub') }}
        </p>

        <div
          class="rise mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
          style="--rise-delay: 270ms"
        >
          <SharedStartButton attention />

          <UiButton
            :label="t('hero.secondary')"
            to="#features"
            trailing-icon="i-lucide-chevron-down"
            size="xl"
            color="neutral"
            variant="ghost"
            class="rounded-full px-5 font-medium text-[var(--ink-muted)] hover:bg-dokio-50 hover:text-[var(--ink)]"
          />
        </div>
      </div>

      <div
        class="rise relative w-full lg:w-auto lg:flex-[1.1]"
        style="--rise-delay: 360ms"
      >
        <span
          class="orb-aurora"
          aria-hidden="true"
        />

        <span
          class="orb orb-hero"
          aria-hidden="true"
        />

        <div
          class="float-badge glass-chip absolute -top-3 z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-dokio-700 shadow-sm end-2 sm:end-6 lg:-end-2"
          style="--badge-delay: 0.4s"
        >
          <span class="size-1.5 rounded-full bg-emerald-500" />
          {{ t('hero.badgeOrder') }}
        </div>

        <div
          class="float-badge float-badge-b glass-chip absolute bottom-6 z-10 inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-emerald-700 shadow-sm start-1 sm:start-4 lg:-start-3"
          style="--badge-delay: 1.1s"
        >
          <UiIcon
            name="i-lucide-trending-up"
            class="size-3.5"
          />
          {{ t('hero.badgeRevenue') }}
        </div>

        <LandingDashboardMockup class="float mockup-tilt relative z-[1] block" />
      </div>
    </div>
  </section>
</template>
