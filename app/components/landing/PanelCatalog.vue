<script setup lang="ts">
/**
 * 02 — the catalog as a merchant actually works with it: a table, not a gallery.
 */
const { t } = useI18n()

const rows = computed(() => [
  {
    name: t('demo.products.shirt'),
    meta: `3 ${t('demo.catalog.variants')}`,
    image: '/products/shirt.png',
    price: '640',
    stock: '48',
    published: true
  },
  {
    name: t('demo.products.bag'),
    meta: `2 ${t('demo.catalog.variants')}`,
    image: '/products/bag.png',
    price: '1,180',
    stock: '12',
    published: true
  },
  {
    name: t('demo.products.earbuds'),
    meta: `1 ${t('demo.catalog.variants')}`,
    image: '/products/earbuds.png',
    price: '890',
    stock: '0',
    published: false
  }
])
</script>

<template>
  <SharedPanel
    chrome="app"
    :label="t('demo.catalog.title')"
  >
    <div class="flex items-center gap-2 border-b border-line px-4 py-3">
      <span class="flex flex-1 items-center gap-1.5 rounded-md border border-line bg-canvas px-2.5 py-1.5 text-[0.625rem] text-ink-soft">
        <UiIcon
          name="i-lucide-search"
          class="size-3"
        />
        {{ t('demo.dashboard.search') }}
      </span>
      <span class="btn btn-primary h-7 gap-1 px-2.5 text-[0.625rem]">
        <UiIcon
          name="i-lucide-plus"
          class="size-3"
        />
        {{ t('demo.catalog.add') }}
      </span>
    </div>

    <!-- Header and rows share one column template so the columns actually line up. -->
    <div class="grid grid-cols-[1fr_5rem_4.5rem] items-center gap-x-3 border-b border-line px-4 py-2 text-[0.5625rem] font-medium tracking-wide text-ink-soft uppercase sm:grid-cols-[1fr_5.5rem_3.5rem_5rem] sm:gap-x-4">
      <span>{{ t('demo.catalog.product') }}</span>
      <span class="text-end">{{ t('demo.catalog.price') }}</span>
      <span class="hidden text-end sm:block">{{ t('demo.catalog.stock') }}</span>
      <span class="text-end">{{ t('demo.catalog.state') }}</span>
    </div>

    <ul>
      <li
        v-for="(row, index) in rows"
        :key="row.name"
        class="grid grid-cols-[1fr_5rem_4.5rem] items-center gap-x-3 px-4 py-3 sm:grid-cols-[1fr_5.5rem_3.5rem_5rem] sm:gap-x-4"
        :class="index > 0 ? 'border-t border-line' : ''"
      >
        <div class="flex min-w-0 items-center gap-2.5">
          <span class="size-8 shrink-0 overflow-hidden rounded-md bg-[#eef1f8]">
            <img
              :src="row.image"
              alt=""
              class="size-full object-cover"
              width="64"
              height="64"
              loading="lazy"
              decoding="async"
            >
          </span>
          <div class="min-w-0">
            <p class="truncate text-[0.6875rem] font-medium text-ink">
              {{ row.name }}
            </p>
            <p class="truncate text-[0.625rem] text-ink-soft">
              {{ row.meta }}
            </p>
          </div>
        </div>

        <p class="num text-end text-[0.6875rem] text-ink">
          {{ row.price }}
          <span class="text-[0.5625rem] text-ink-soft">{{ t('demo.currency') }}</span>
        </p>

        <p
          class="num hidden text-end text-[0.6875rem] sm:block"
          :class="row.stock === '0' ? 'text-ink-soft' : 'text-ink'"
        >
          {{ row.stock }}
        </p>

        <span
          class="justify-self-end rounded-full px-2 py-0.5 text-[0.5625rem] font-medium"
          :class="row.published
            ? 'bg-emerald-50 text-emerald-700'
            : 'bg-canvas text-ink-soft ring-1 ring-line'"
        >
          {{ row.published ? t('demo.catalog.published') : t('demo.catalog.draft') }}
        </span>
      </li>
    </ul>
  </SharedPanel>
</template>
