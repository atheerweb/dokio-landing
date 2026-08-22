<script setup lang="ts">
/**
 * The customer-facing side of Dokio: a storefront as a shopper would meet it.
 * Illustrative catalog, so the frame is hidden from assistive tech.
 */
const { t } = useI18n()

const { target, isLive } = useLiveOnView(0.15)

const nav = computed(() => [
  t('demo.nav.home'),
  t('demo.nav.shop'),
  t('demo.nav.about')
])

const featured = computed(() => ({
  name: t('demo.products.shirt'),
  price: '640',
  image: '/products/shirt.png'
}))

const catalog = computed(() => [
  { name: t('demo.products.bag'), price: '1,180', image: '/products/bag.png' },
  { name: t('demo.products.earbuds'), price: '890', image: '/products/earbuds.png' },
  { name: t('demo.products.shirt'), price: '640', image: '/products/shirt.png' }
])

const sizes = ['S', 'M', 'L']
</script>

<template>
  <SharedPanel
    ref="target"
    chrome="browser"
    :url="t('demo.theme.domainValue')"
    elevated
    :class="isLive ? 'is-live' : ''"
  >
    <div class="flex items-center gap-6 border-b border-line px-5 py-3.5">
      <div class="flex items-center gap-2">
        <AppLogo class="size-4" />
        <p class="text-[0.8125rem] font-semibold tracking-tight text-ink">
          {{ t('demo.setup.storeNameValue') }}
        </p>
      </div>

      <nav class="hidden items-center gap-5 text-[0.6875rem] text-ink-muted sm:flex">
        <span
          v-for="(item, index) in nav"
          :key="item"
          :class="index === 1 ? 'text-ink' : ''"
        >
          {{ item }}
        </span>
      </nav>

      <div class="ms-auto flex items-center gap-3 text-ink-muted">
        <UiIcon
          name="i-lucide-search"
          class="size-3.5"
        />
        <span class="relative">
          <UiIcon
            name="i-lucide-shopping-bag"
            class="size-3.5"
          />
          <span class="num absolute -top-1.5 -end-1.5 grid size-3.5 place-items-center rounded-full bg-dokio-700 text-[0.5rem] font-medium text-white">
            2
          </span>
        </span>
      </div>
    </div>

    <div class="grid sm:grid-cols-[1.15fr_1fr]">
      <div class="relative bg-[#eef1f8]">
        <img
          :src="featured.image"
          alt=""
          class="aspect-[4/3] size-full object-cover sm:aspect-auto sm:min-h-[19rem]"
          width="720"
          height="540"
          fetchpriority="high"
        >
        <span class="absolute top-4 start-4 rounded-full bg-paper/90 px-2.5 py-1 text-[0.625rem] font-medium text-ink backdrop-blur-sm">
          {{ t('demo.featured') }}
        </span>
      </div>

      <div class="flex flex-col justify-center gap-5 border-t border-line px-6 py-8 sm:border-t-0 sm:border-s sm:px-8">
        <div>
          <p class="display-sm text-[1.375rem] sm:text-2xl">
            {{ featured.name }}
          </p>
          <p class="num mt-2.5 text-base text-ink">
            {{ featured.price }}
            <span class="text-xs text-ink-soft">{{ t('demo.currency') }}</span>
          </p>
        </div>

        <div class="flex gap-1.5">
          <span
            v-for="(size, index) in sizes"
            :key="size"
            class="num grid h-8 w-9 place-items-center rounded-md border text-[0.6875rem]"
            :class="index === 1
              ? 'border-ink bg-ink text-white'
              : 'border-line text-ink-muted'"
          >
            {{ size }}
          </span>
        </div>

        <div class="flex flex-col gap-3">
          <span class="btn btn-primary h-10 px-4 text-[0.8125rem]">
            {{ t('demo.addToCart') }}
          </span>
          <span class="flex items-center gap-1.5 text-[0.6875rem] text-ink-soft">
            <span class="live-dot size-1.5 rounded-full bg-emerald-600" />
            {{ t('demo.inStock') }}
          </span>
        </div>
      </div>
    </div>

    <ul class="grid grid-cols-3 border-t border-line">
      <li
        v-for="(product, index) in catalog"
        :key="index"
        class="stagger-row flex flex-col gap-2 p-3 sm:p-4"
        :class="index > 0 ? 'border-s border-line' : ''"
        :style="{ '--row-delay': `${300 + index * 110}ms` }"
      >
        <span class="aspect-square overflow-hidden rounded-md bg-[#eef1f8]">
          <img
            :src="product.image"
            alt=""
            class="size-full object-cover"
            width="200"
            height="200"
            loading="lazy"
            decoding="async"
          >
        </span>
        <div class="min-w-0">
          <p class="truncate text-[0.6875rem] text-ink">
            {{ product.name }}
          </p>
          <p class="num mt-0.5 text-[0.6875rem] text-ink-soft">
            {{ product.price }} {{ t('demo.currency') }}
          </p>
        </div>
      </li>
    </ul>
  </SharedPanel>
</template>
