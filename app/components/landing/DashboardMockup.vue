<script setup lang="ts">
/**
 * Decorative product imagery, built in markup so it stays crisp and localized.
 * Hidden from assistive tech because the data is illustrative, not real.
 * Animates into a "live" state when scrolled into view.
 */
withDefaults(defineProps<{
  variant?: 'dashboard' | 'storefront'
}>(), {
  variant: 'dashboard'
})

const { t, locale } = useI18n()

const rootEl = ref<HTMLElement | null>(null)
const isLive = ref(false)

const rail = [
  'i-lucide-layout-dashboard',
  'i-lucide-warehouse',
  'i-lucide-shopping-bag'
]

const statTargets = [
  { key: 'visitors', target: 16431, icon: 'i-lucide-users', trend: '+15.5%', up: true },
  { key: 'orders', target: 312, icon: 'i-lucide-shopping-bag', trend: '+8.2%', up: true },
  { key: 'revenue', target: 48250, icon: 'i-lucide-wallet', trend: '-2.1%', up: false }
] as const

const displayed = reactive({
  visitors: 16431,
  orders: 312,
  revenue: 48250
})

const bars = [42, 58, 48, 72, 64, 88, 70]

const orders = computed(() => [
  {
    name: t('mockup.products.shirt'),
    amount: '640',
    status: t('mockup.status.delivered'),
    tone: 'text-emerald-700 bg-emerald-50',
    image: '/products/shirt.png',
    pulse: false
  },
  {
    name: t('mockup.products.bag'),
    amount: '1,180',
    status: t('mockup.status.processing'),
    tone: 'text-amber-700 bg-amber-50',
    image: '/products/bag.png',
    pulse: true
  },
  {
    name: t('mockup.products.earbuds'),
    amount: '890',
    status: t('mockup.status.confirmed'),
    tone: 'text-dokio-700 bg-dokio-50',
    image: '/products/earbuds.png',
    pulse: false
  }
])

const products = computed(() => [
  {
    name: t('mockup.products.shirt'),
    price: '640',
    image: '/products/shirt.png'
  },
  {
    name: t('mockup.products.bag'),
    price: '1,180',
    image: '/products/bag.png'
  },
  {
    name: t('mockup.products.earbuds'),
    price: '890',
    image: '/products/earbuds.png'
  }
])

function formatCount(value: number) {
  return Math.round(value).toLocaleString(locale.value === 'ar' ? 'en-US' : undefined)
}

function animateCount(key: 'visitors' | 'orders' | 'revenue', target: number) {
  const start = Math.round(target * 0.7)
  const duration = 1200
  const began = performance.now()
  displayed[key] = start

  function frame(now: number) {
    const progress = Math.min(1, (now - began) / duration)
    const eased = 1 - (1 - progress) ** 3
    displayed[key] = start + (target - start) * eased

    if (progress < 1) {
      requestAnimationFrame(frame)
    } else {
      displayed[key] = target
    }
  }

  requestAnimationFrame(frame)
}

function startLive() {
  if (isLive.value) {
    return
  }

  isLive.value = true

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    for (const stat of statTargets) {
      displayed[stat.key] = stat.target
    }
    return
  }

  for (const stat of statTargets) {
    animateCount(stat.key, stat.target)
  }
}

let observer: IntersectionObserver | undefined

onMounted(() => {
  const el = rootEl.value
  if (!el) {
    return
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    startLive()
    return
  }

  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        startLive()
        observer?.disconnect()
        break
      }
    }
  }, {
    threshold: 0.25
  })

  observer.observe(el)
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<template>
  <div
    ref="rootEl"
    class="glass-raised rounded-[1.75rem] p-2 sm:p-2.5"
    :class="{ 'is-live': isLive }"
    aria-hidden="true"
  >
    <div
      class="flex overflow-hidden rounded-[1.35rem] bg-[#f0f4f9] ring-1 ring-dokio-100"
      :dir="locale === 'ar' ? 'rtl' : 'ltr'"
    >
      <div class="hidden w-14 shrink-0 flex-col items-center gap-3 border-e border-dokio-100/80 bg-white px-2 py-4 sm:flex">
        <span class="size-7 overflow-hidden rounded-xl">
          <img
            src="/logo.png"
            alt=""
            class="size-full object-cover"
          >
        </span>
        <span
          v-for="(icon, index) in rail"
          :key="icon"
          class="grid size-9 place-items-center rounded-xl"
          :class="index === 0 ? 'bg-dokio-50 text-dokio-700' : 'text-slate-400'"
        >
          <UiIcon
            :name="icon"
            class="size-4"
          />
        </span>
      </div>

      <div class="min-w-0 flex-1">
        <div class="flex items-center gap-3 border-b border-dokio-100/80 bg-white/80 px-4 py-3">
          <p class="truncate text-[11px] font-semibold text-[var(--ink)] sm:text-xs">
            {{ variant === 'storefront' ? t('mockup.storefront') : t('mockup.dashboard') }}
          </p>

          <div class="ms-auto flex items-center gap-2">
            <div class="hidden items-center gap-1.5 rounded-full bg-[#f0f4f9] px-2.5 py-1 ring-1 ring-dokio-100 sm:flex">
              <UiIcon
                name="i-lucide-search"
                class="size-3 text-slate-400"
              />
              <span class="text-[10px] text-slate-400">
                {{ t('mockup.search') }}
              </span>
            </div>
            <span class="grid size-6 place-items-center rounded-full bg-dokio-700 text-[9px] font-semibold text-white">
              YE
            </span>
          </div>
        </div>

        <div
          v-if="variant === 'dashboard'"
          class="space-y-3 p-3 sm:p-4"
        >
          <div class="grid grid-cols-3 gap-2">
            <div
              v-for="(stat, index) in statTargets"
              :key="stat.key"
              class="mockup-row rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-dokio-50"
              :class="index === 2 ? 'hidden sm:block' : ''"
              :style="{ '--row-delay': `${index * 80}ms` }"
            >
              <div class="flex items-start justify-between gap-1">
                <p class="truncate text-[9px] text-slate-500 sm:text-[10px]">
                  {{ t(`mockup.${stat.key}`) }}
                </p>
                <span class="grid size-6 shrink-0 place-items-center rounded-lg bg-dokio-50 text-dokio-700">
                  <UiIcon
                    :name="stat.icon"
                    class="size-3"
                  />
                </span>
              </div>
              <p class="mt-1 text-sm font-bold text-[var(--ink)] sm:text-base tabular-nums">
                {{ formatCount(displayed[stat.key]) }}
              </p>
              <span
                class="mt-1 inline-flex rounded-full px-1.5 py-0.5 text-[9px] font-medium"
                :class="stat.up ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-600'"
              >
                {{ stat.trend }}
              </span>
            </div>
          </div>

          <div class="grid gap-2 sm:grid-cols-[1.4fr_1fr]">
            <div
              class="mockup-row rounded-2xl bg-white p-3 shadow-sm ring-1 ring-dokio-50"
              style="--row-delay: 200ms"
            >
              <div class="flex items-center justify-between gap-2">
                <div>
                  <p class="text-[10px] text-slate-500">
                    {{ t('mockup.revenue') }}
                  </p>
                  <p class="mt-0.5 text-sm font-bold text-[var(--ink)] tabular-nums">
                    {{ formatCount(displayed.revenue) }}
                    <span class="text-[9px] font-medium text-slate-400">
                      {{ t('mockup.currency') }}
                    </span>
                  </p>
                </div>
                <span class="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[9px] font-medium text-emerald-700">
                  {{ t('mockup.trend') }}
                </span>
              </div>

              <svg
                class="mt-3 h-14 w-full"
                viewBox="0 0 200 56"
                fill="none"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient
                    id="mockup-area"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stop-color="#0136a7"
                      stop-opacity="0.22"
                    />
                    <stop
                      offset="100%"
                      stop-color="#0136a7"
                      stop-opacity="0"
                    />
                  </linearGradient>
                </defs>
                <path
                  class="mockup-chart-fill"
                  d="M0 42 C20 38 30 28 50 30 C70 32 80 18 100 20 C120 22 130 34 150 28 C170 22 180 14 200 16 L200 56 L0 56 Z"
                  fill="url(#mockup-area)"
                />
                <path
                  class="mockup-chart-stroke"
                  d="M0 42 C20 38 30 28 50 30 C70 32 80 18 100 20 C120 22 130 34 150 28 C170 22 180 14 200 16"
                  stroke="#0136a7"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  fill="none"
                />
              </svg>
            </div>

            <div
              class="mockup-row rounded-2xl bg-white p-3 shadow-sm ring-1 ring-dokio-50"
              style="--row-delay: 280ms"
            >
              <p class="text-[10px] text-slate-500">
                {{ t('mockup.orders') }}
              </p>
              <div class="mt-3 flex h-16 items-end gap-1.5">
                <span
                  v-for="(bar, index) in bars"
                  :key="index"
                  class="mockup-bar flex-1 rounded-t-md"
                  :class="index === 5 ? 'bg-dokio-700' : 'bg-dokio-100'"
                  :style="{ 'height': `${bar}%`, '--bar-delay': `${index * 70}ms` }"
                />
              </div>
            </div>
          </div>

          <div class="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-dokio-50">
            <p class="border-b border-dokio-50 px-3 py-2 text-[10px] font-semibold text-slate-500">
              {{ t('mockup.latestOrders') }}
            </p>
            <ul class="divide-y divide-dokio-50">
              <li
                v-for="(order, index) in orders"
                :key="order.name"
                class="mockup-row flex items-center gap-2.5 px-3 py-2"
                :style="{ '--row-delay': `${360 + index * 90}ms` }"
              >
                <span class="size-7 shrink-0 overflow-hidden rounded-lg bg-dokio-50 ring-1 ring-dokio-100">
                  <img
                    :src="order.image"
                    alt=""
                    class="size-full object-cover"
                    loading="lazy"
                    decoding="async"
                  >
                </span>
                <p class="min-w-0 flex-1 truncate text-[11px] font-medium text-[var(--ink)]">
                  {{ order.name }}
                </p>
                <span
                  class="hidden shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-medium sm:inline"
                  :class="[order.tone, order.pulse ? 'status-pulse' : '']"
                >
                  {{ order.status }}
                </span>
                <p class="shrink-0 text-[11px] font-semibold text-[var(--ink)]">
                  {{ order.amount }}
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div
          v-else
          class="grid grid-cols-2 gap-2.5 p-4 sm:grid-cols-3"
        >
          <div
            v-for="(product, index) in products"
            :key="product.name"
            class="mockup-row overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-dokio-50"
            :class="index === 2 ? 'hidden sm:block' : ''"
            :style="{ '--row-delay': `${index * 110}ms` }"
          >
            <div class="aspect-4/3 overflow-hidden bg-dokio-50">
              <img
                :src="product.image"
                alt=""
                class="size-full object-cover"
                loading="lazy"
                decoding="async"
              >
            </div>
            <div class="space-y-1.5 p-2.5">
              <p class="truncate text-[11px] font-medium text-[var(--ink)]">
                {{ product.name }}
              </p>
              <p class="text-[11px] font-bold text-[var(--ink)]">
                {{ product.price }}
                <span class="text-[9px] font-medium text-slate-400">
                  {{ t('mockup.currency') }}
                </span>
              </p>
              <p class="cart-press truncate rounded-full bg-dokio-700 px-2 py-1 text-center text-[9px] font-medium text-white">
                {{ t('mockup.addToCart') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
