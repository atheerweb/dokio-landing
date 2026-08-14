<script setup lang="ts">
const { t } = useI18n()

const items = computed(() => [
  {
    icon: 'i-lucide-shopping-bag',
    title: t('audience.merchants.title'),
    description: t('audience.merchants.description')
  },
  {
    icon: 'i-lucide-sparkles',
    title: t('audience.brands.title'),
    description: t('audience.brands.description')
  },
  {
    icon: 'i-lucide-trending-up',
    title: t('audience.growing.title'),
    description: t('audience.growing.description')
  }
])
</script>

<template>
  <section
    id="audience"
    class="scroll-mt-24 px-4 py-24 sm:py-32"
  >
    <div class="mx-auto max-w-5xl">
      <LandingSectionHeading
        v-reveal
        :eyebrow="t('audience.eyebrow')"
        :title="t('audience.title')"
        :description="t('audience.description')"
      />

      <ul class="mt-14 grid gap-4 md:grid-cols-3">
        <li
          v-for="(item, index) in items"
          :key="item.title"
          v-reveal.scale="index * 110"
          class="group glass-soft sheen hover-lift overflow-hidden rounded-3xl p-6"
        >
          <span class="icon-play inline-flex rounded-xl bg-gradient-to-br from-dokio-100 to-dokio-50 p-2 text-dokio-600 ring-1 ring-white/70 ring-inset">
            <UiIcon
              :name="item.icon"
              class="size-6"
            />
          </span>
          <h3 class="mt-4 text-lg font-semibold text-[var(--ink)]">
            {{ item.title }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
            {{ item.description }}
          </p>
        </li>
      </ul>
    </div>
  </section>
</template>
