<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section
    id="start"
    class="scroll-mt-24 px-4 pt-8 pb-28 sm:pb-36"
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

        <div class="glass-raised relative z-[1] overflow-hidden rounded-[2.25rem] px-6 py-14 text-center sm:px-16 sm:py-16">
          <h2 class="text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
            {{ t('cta.title') }}
          </h2>

          <p class="mx-auto mt-4 max-w-md text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            {{ t('cta.description') }}
          </p>

          <div class="mt-9 flex justify-center">
            <StartButton attention />
          </div>

          <p class="mt-5 text-sm text-[var(--ink-muted)]">
            {{ t('cta.note') }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
