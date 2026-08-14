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
      <SectionHeading
        v-reveal
        :eyebrow="t('audience.eyebrow')"
        :title="t('audience.title')"
        :description="t('audience.description')"
      />

      <ul class="mt-14 grid gap-4 md:grid-cols-3">
        <li
          v-for="(item, index) in items"
          :key="item.title"
          v-reveal="index * 110"
          class="glass-soft sheen overflow-hidden rounded-3xl p-6"
        >
          <UIcon
            :name="item.icon"
            class="size-6 text-dokio-100"
          />
          <h3 class="mt-4 text-lg font-semibold">
            {{ item.title }}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-white/75">
            {{ item.description }}
          </p>
        </li>
      </ul>
    </div>
  </section>
</template>
