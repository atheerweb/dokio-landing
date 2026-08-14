<script setup lang="ts">
const { t } = useI18n()

const items = computed(() => [
  {
    icon: 'i-lucide-store',
    title: t('features.store.title'),
    description: t('features.store.description'),
    span: 'lg:col-span-2',
    featured: true
  },
  {
    icon: 'i-lucide-package',
    title: t('features.products.title'),
    description: t('features.products.description'),
    span: '',
    featured: false
  },
  {
    icon: 'i-lucide-clipboard-list',
    title: t('features.orders.title'),
    description: t('features.orders.description'),
    span: '',
    featured: false
  },
  {
    icon: 'i-lucide-wallet',
    title: t('features.payments.title'),
    description: t('features.payments.description'),
    span: 'lg:col-span-2',
    featured: false
  }
])
</script>

<template>
  <section
    id="features"
    class="scroll-mt-24 px-4 py-24 sm:py-32"
  >
    <div class="mx-auto max-w-6xl">
      <LandingSectionHeading
        v-reveal
        :eyebrow="t('features.eyebrow')"
        :title="t('features.title')"
        :description="t('features.description')"
      />

      <ul class="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li
          v-for="(item, index) in items"
          :key="item.title"
          v-reveal.scale="index * 80"
          class="group glass-card sheen hover-lift overflow-hidden rounded-3xl p-6 sm:p-7"
          :class="item.span"
        >
          <span class="icon-play grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-dokio-100 to-dokio-50 text-dokio-700 ring-1 ring-white/70 ring-inset">
            <UiIcon
              :name="item.icon"
              class="size-5"
            />
          </span>

          <h3
            class="mt-5 font-semibold text-[var(--ink)]"
            :class="item.featured ? 'text-xl' : 'text-lg'"
          >
            {{ item.title }}
          </h3>

          <p
            class="mt-2 leading-relaxed text-[var(--ink-muted)]"
            :class="item.featured ? 'text-base max-w-md' : 'text-sm'"
          >
            {{ item.description }}
          </p>
        </li>
      </ul>
    </div>
  </section>
</template>
