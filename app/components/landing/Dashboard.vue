<script setup lang="ts">
/**
 * The merchant dashboard at full size. Figures count up once when the panel
 * arrives so the screen reads as a live business rather than a screenshot.
 */
const { t } = useI18n()

const { target, isLive } = useLiveOnView(0.2)
const { values, run } = useCountUp({ revenue: 48250, orders: 312, visitors: 16431 })

watch(isLive, (live) => {
  if (live) {
    run()
  }
}, { immediate: true })

const nav = computed(() => [
  { icon: 'i-lucide-layout-dashboard', label: t('demo.dashboard.nav.overview') },
  { icon: 'i-lucide-package', label: t('demo.dashboard.nav.products') },
  { icon: 'i-lucide-receipt-text', label: t('demo.dashboard.nav.orders') },
  { icon: 'i-lucide-store', label: t('demo.dashboard.nav.storefront') },
  { icon: 'i-lucide-truck', label: t('demo.dashboard.nav.shipping') },
  { icon: 'i-lucide-chart-no-axes-column', label: t('demo.dashboard.nav.analytics') },
  { icon: 'i-lucide-settings', label: t('demo.dashboard.nav.settings') }
])

const stats = computed(() => [
  { key: 'revenue' as const, label: t('demo.dashboard.revenue'), trend: '+18%', currency: true },
  { key: 'orders' as const, label: t('demo.dashboard.orders'), trend: '+8.2%', currency: false },
  { key: 'visitors' as const, label: t('demo.dashboard.visitors'), trend: '+15.5%', currency: false }
])

const bars = [46, 62, 51, 74, 58, 92, 71]

const top = computed(() => [
  { name: t('demo.products.bag'), image: '/products/bag.png', share: 46 },
  { name: t('demo.products.shirt'), image: '/products/shirt.png', share: 33 },
  { name: t('demo.products.earbuds'), image: '/products/earbuds.png', share: 21 }
])

const orders = computed(() => [
  { id: '#1042', name: t('demo.products.bag'), image: '/products/bag.png', city: t('demo.cities.cairo'), total: '1,180', status: t('demo.status.confirmed'), tone: 'bg-dokio-50 text-dokio-700' },
  { id: '#1041', name: t('demo.products.shirt'), image: '/products/shirt.png', city: t('demo.cities.alexandria'), total: '640', status: t('demo.status.shipped'), tone: 'bg-amber-50 text-amber-700' },
  { id: '#1040', name: t('demo.products.earbuds'), image: '/products/earbuds.png', city: t('demo.cities.mansoura'), total: '890', status: t('demo.status.delivered'), tone: 'bg-emerald-50 text-emerald-700' }
])

function format(value: number) {
  return Math.round(value).toLocaleString('en-US')
}
</script>

<template>
  <SharedPanel
    ref="target"
    elevated
    :class="isLive ? 'is-live' : ''"
  >
    <div class="flex bg-canvas">
      <aside class="hidden w-44 shrink-0 flex-col border-e border-line bg-paper p-3 lg:flex">
        <div class="flex items-center gap-2 px-1.5 py-1.5">
          <AppLogo class="size-4" />
          <p class="truncate text-xs font-semibold tracking-tight text-ink">
            {{ t('demo.setup.storeNameValue') }}
          </p>
        </div>

        <nav class="mt-4 space-y-0.5">
          <span
            v-for="(item, index) in nav"
            :key="item.label"
            class="flex items-center gap-2.5 rounded-md px-2 py-1.5 text-[0.6875rem]"
            :class="index === 0 ? 'bg-dokio-50 font-medium text-dokio-700' : 'text-ink-muted'"
          >
            <UiIcon
              :name="item.icon"
              class="size-3.5 shrink-0"
            />
            <span class="truncate">{{ item.label }}</span>
          </span>
        </nav>
      </aside>

      <div class="min-w-0 flex-1">
        <div class="flex items-center gap-3 border-b border-line bg-paper px-4 py-2.5">
          <p class="text-xs font-semibold text-ink">
            {{ t('demo.dashboard.nav.overview') }}
          </p>
          <span class="ms-auto hidden items-center gap-1.5 rounded-md border border-line bg-canvas px-2.5 py-1.5 text-[0.625rem] text-ink-soft sm:flex">
            <UiIcon
              name="i-lucide-search"
              class="size-3"
            />
            {{ t('demo.dashboard.search') }}
          </span>
          <span class="num grid size-6 shrink-0 place-items-center rounded-full bg-ink text-[0.5625rem] font-medium text-white">
            YE
          </span>
        </div>

        <div class="space-y-3 p-3 sm:p-4">
          <div class="grid grid-cols-3 gap-3">
            <div
              v-for="(stat, index) in stats"
              :key="stat.key"
              class="stagger-row panel-flat p-3"
              :style="{ '--row-delay': `${index * 90}ms` }"
            >
              <p class="truncate text-[0.625rem] text-ink-soft">
                {{ stat.label }}
              </p>
              <p class="num mt-1.5 text-sm font-semibold text-ink sm:text-base">
                {{ format(values[stat.key]) }}
                <span
                  v-if="stat.currency"
                  class="text-[0.5625rem] font-normal text-ink-soft"
                >{{ t('demo.currency') }}</span>
              </p>
              <p class="mt-1.5 flex items-center gap-1 text-[0.5625rem] text-emerald-700">
                <UiIcon
                  name="i-lucide-trending-up"
                  class="size-2.5 shrink-0"
                />
                <span class="num">{{ stat.trend }}</span>
                <span class="hidden truncate text-ink-soft sm:inline">{{ t('demo.dashboard.trend') }}</span>
              </p>
            </div>
          </div>

          <div class="grid gap-3 sm:grid-cols-[1.5fr_1fr]">
            <div
              class="stagger-row panel-flat p-3"
              style="--row-delay: 280ms"
            >
              <p class="text-[0.625rem] text-ink-soft">
                {{ t('demo.dashboard.revenue') }}
              </p>

              <svg
                class="mt-3 h-24 w-full"
                viewBox="0 0 300 92"
                fill="none"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient
                    id="dokio-area"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop
                      offset="0%"
                      stop-color="#0136a7"
                      stop-opacity="0.18"
                    />
                    <stop
                      offset="100%"
                      stop-color="#0136a7"
                      stop-opacity="0"
                    />
                  </linearGradient>
                </defs>

                <path
                  class="spark-area"
                  d="M0 70C25 66 40 52 65 56C90 60 105 38 130 42C155 46 170 58 195 50C220 42 235 22 260 26C275 28 288 20 300 16L300 92L0 92Z"
                  fill="url(#dokio-area)"
                />
                <path
                  class="spark-line"
                  pathLength="1"
                  d="M0 70C25 66 40 52 65 56C90 60 105 38 130 42C155 46 170 58 195 50C220 42 235 22 260 26C275 28 288 20 300 16"
                  stroke="#0136a7"
                  stroke-width="2"
                  stroke-linecap="round"
                  vector-effect="non-scaling-stroke"
                  fill="none"
                />
              </svg>
            </div>

            <div
              class="stagger-row panel-flat p-3"
              style="--row-delay: 340ms"
            >
              <p class="text-[0.625rem] text-ink-soft">
                {{ t('demo.dashboard.orders') }}
              </p>
              <div class="mt-3 flex h-24 items-end gap-1.5">
                <span
                  v-for="(bar, index) in bars"
                  :key="index"
                  class="bar flex-1 rounded-t-sm"
                  :class="index === 5 ? 'bg-dokio-700' : 'bg-dokio-100'"
                  :style="{ 'height': `${bar}%`, '--bar-delay': `${360 + index * 60}ms` }"
                />
              </div>
            </div>
          </div>

          <div class="grid gap-3 sm:grid-cols-[1fr_1.35fr]">
            <div
              class="stagger-row panel-flat p-3"
              style="--row-delay: 420ms"
            >
              <p class="text-[0.625rem] text-ink-soft">
                {{ t('demo.dashboard.topProducts') }}
              </p>
              <ul class="mt-2.5 space-y-2.5">
                <li
                  v-for="item in top"
                  :key="item.name"
                  class="flex items-center gap-2"
                >
                  <span class="size-6 shrink-0 overflow-hidden rounded-sm bg-[#eef1f8]">
                    <img
                      :src="item.image"
                      alt=""
                      class="size-full object-cover"
                      width="48"
                      height="48"
                      loading="lazy"
                      decoding="async"
                    >
                  </span>
                  <div class="min-w-0 flex-1">
                    <p class="truncate text-[0.625rem] text-ink">
                      {{ item.name }}
                    </p>
                    <span class="mt-1 block h-1 rounded-full bg-canvas">
                      <span
                        class="block h-full rounded-full bg-dokio-400"
                        :style="{ width: `${item.share}%` }"
                      />
                    </span>
                  </div>
                  <span class="num shrink-0 text-[0.5625rem] text-ink-soft">{{ item.share }}%</span>
                </li>
              </ul>
            </div>

            <div
              class="stagger-row panel-flat overflow-hidden"
              style="--row-delay: 480ms"
            >
              <p class="border-b border-line px-3 py-2 text-[0.625rem] text-ink-soft">
                {{ t('demo.dashboard.latest') }}
              </p>
              <ul>
                <li
                  v-for="(order, index) in orders"
                  :key="order.id"
                  class="flex items-center gap-2.5 px-3 py-2"
                  :class="index > 0 ? 'border-t border-line' : ''"
                >
                  <span class="size-6 shrink-0 overflow-hidden rounded-sm bg-[#eef1f8]">
                    <img
                      :src="order.image"
                      alt=""
                      class="size-full object-cover"
                      width="48"
                      height="48"
                      loading="lazy"
                      decoding="async"
                    >
                  </span>
                  <div class="min-w-0 flex-1">
                    <p class="truncate text-[0.625rem] font-medium text-ink">
                      {{ order.name }}
                    </p>
                    <p class="num truncate text-[0.5625rem] text-ink-soft">
                      {{ order.id }} — {{ order.city }}
                    </p>
                  </div>
                  <span
                    class="hidden shrink-0 rounded-full px-1.5 py-0.5 text-[0.5rem] font-medium sm:inline"
                    :class="order.tone"
                  >
                    {{ order.status }}
                  </span>
                  <span class="num shrink-0 text-[0.625rem] font-medium text-ink">
                    {{ order.total }}
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </SharedPanel>
</template>
