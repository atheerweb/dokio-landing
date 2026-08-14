<script setup lang="ts">
/**
 * Decorative product imagery, built in markup so it stays crisp and localized.
 * Hidden from assistive tech because the data is illustrative, not real.
 */
withDefaults(defineProps<{
  variant?: 'dashboard' | 'storefront'
}>(), {
  variant: 'dashboard'
})

const { t, locale } = useI18n()

const rail = [
  'i-lucide-layout-dashboard',
  'i-lucide-store',
  'i-lucide-package',
  'i-lucide-clipboard-list',
  'i-lucide-wallet'
]

const stats = computed(() => [
  {
    label: t('mockup.revenue'),
    value: '48,250',
    suffix: t('mockup.currency')
  },
  {
    label: t('mockup.orders'),
    value: '312',
    suffix: ''
  },
  {
    label: t('mockup.visitors'),
    value: '5,840',
    suffix: ''
  }
])

const bars = [38, 52, 44, 66, 58, 80, 72]

const orders = computed(() => [
  {
    name: t('mockup.products.shirt'),
    amount: '640',
    status: t('mockup.status.delivered'),
    tone: 'text-emerald-200 bg-emerald-400/15',
    swatch: 'from-dokio-200 to-dokio-400'
  },
  {
    name: t('mockup.products.bag'),
    amount: '1,180',
    status: t('mockup.status.processing'),
    tone: 'text-amber-100 bg-amber-300/15',
    swatch: 'from-dokio-300 to-dokio-600'
  },
  {
    name: t('mockup.products.earbuds'),
    amount: '890',
    status: t('mockup.status.confirmed'),
    tone: 'text-dokio-100 bg-dokio-300/20',
    swatch: 'from-dokio-100 to-dokio-300'
  }
])

const products = computed(() => [
  {
    name: t('mockup.products.shirt'),
    price: '640',
    swatch: 'from-dokio-200 to-dokio-500'
  },
  {
    name: t('mockup.products.bag'),
    price: '1,180',
    swatch: 'from-dokio-300 to-dokio-600'
  },
  {
    name: t('mockup.products.earbuds'),
    price: '890',
    swatch: 'from-dokio-100 to-dokio-400'
  }
])
</script>

<template>
  <div
    class="glass-raised rounded-[1.75rem] p-2 sm:p-2.5"
    aria-hidden="true"
  >
    <div
      class="flex overflow-hidden rounded-[1.35rem] bg-dokio-950/70 ring-1 ring-white/10"
      :dir="locale === 'ar' ? 'rtl' : 'ltr'"
    >
      <!-- icon rail -->
      <div class="hidden shrink-0 flex-col items-center gap-4 border-e border-white/10 bg-white/5 px-3 py-4 sm:flex">
        <span class="size-6 rounded-lg bg-gradient-to-br rtl:bg-gradient-to-bl from-white/80 to-dokio-200/70" />
        <UIcon
          v-for="(icon, index) in rail"
          :key="icon"
          :name="icon"
          class="size-4"
          :class="index === 0 ? 'text-white' : 'text-white/40'"
        />
      </div>

      <div class="min-w-0 flex-1">
        <!-- top bar -->
        <div class="flex items-center gap-3 border-b border-white/10 px-4 py-3">
          <p class="truncate text-[11px] font-medium text-white/80 sm:text-xs">
            {{ variant === 'storefront' ? t('mockup.storefront') : t('mockup.dashboard') }}
          </p>

          <div class="ms-auto flex items-center gap-2">
            <div class="hidden items-center gap-1.5 rounded-full bg-white/8 px-2.5 py-1 sm:flex">
              <UIcon
                name="i-lucide-search"
                class="size-3 text-white/45"
              />
              <span class="text-[10px] text-white/45">
                {{ t('mockup.search') }}
              </span>
            </div>
            <span class="size-5 rounded-full bg-gradient-to-br rtl:bg-gradient-to-bl from-dokio-200 to-dokio-500" />
          </div>
        </div>

        <div
          v-if="variant === 'dashboard'"
          class="space-y-3 p-4"
        >
          <!-- stat tiles -->
          <div class="grid grid-cols-3 gap-2">
            <div
              v-for="(stat, index) in stats"
              :key="stat.label"
              class="rounded-xl border border-white/10 bg-white/6 p-2.5"
              :class="index === 2 ? 'hidden sm:block' : ''"
            >
              <p class="truncate text-[9px] text-white/50 sm:text-[10px]">
                {{ stat.label }}
              </p>
              <p class="mt-1 text-sm font-semibold text-white sm:text-base">
                {{ stat.value }}
                <span
                  v-if="stat.suffix"
                  class="text-[9px] font-normal text-white/55"
                >{{ stat.suffix }}</span>
              </p>
            </div>
          </div>

          <!-- revenue chart -->
          <div class="rounded-xl border border-white/10 bg-white/6 p-3">
            <div class="flex items-center gap-2">
              <UIcon
                name="i-lucide-trending-up"
                class="size-3.5 text-emerald-300"
              />
              <p class="truncate text-[10px] text-white/60">
                {{ t('mockup.trend') }}
              </p>
            </div>

            <div class="mt-3 flex h-16 items-end gap-1.5">
              <span
                v-for="(bar, index) in bars"
                :key="index"
                class="flex-1 rounded-t-sm bg-gradient-to-t from-dokio-500/50 to-dokio-200/90"
                :style="{ height: `${bar}%` }"
              />
            </div>
          </div>

          <!-- orders -->
          <div class="rounded-xl border border-white/10 bg-white/6">
            <p class="border-b border-white/10 px-3 py-2 text-[10px] font-medium text-white/60">
              {{ t('mockup.latestOrders') }}
            </p>
            <ul class="divide-y divide-white/5">
              <li
                v-for="order in orders"
                :key="order.name"
                class="flex items-center gap-2.5 px-3 py-2"
              >
                <span
                  class="size-7 shrink-0 rounded-lg bg-gradient-to-br rtl:bg-gradient-to-bl"
                  :class="order.swatch"
                />
                <p class="min-w-0 flex-1 truncate text-[11px] text-white/85">
                  {{ order.name }}
                </p>
                <span
                  class="hidden shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-medium sm:inline"
                  :class="order.tone"
                >
                  {{ order.status }}
                </span>
                <p class="shrink-0 text-[11px] font-semibold text-white">
                  {{ order.amount }}
                </p>
              </li>
            </ul>
          </div>
        </div>

        <!-- storefront view -->
        <div
          v-else
          class="grid grid-cols-2 gap-2.5 p-4 sm:grid-cols-3"
        >
          <div
            v-for="(product, index) in products"
            :key="product.name"
            class="overflow-hidden rounded-xl border border-white/10 bg-white/6"
            :class="index === 2 ? 'hidden sm:block' : ''"
          >
            <div
              class="aspect-4/3 bg-gradient-to-br rtl:bg-gradient-to-bl"
              :class="product.swatch"
            />
            <div class="space-y-1.5 p-2.5">
              <p class="truncate text-[11px] text-white/85">
                {{ product.name }}
              </p>
              <p class="text-[11px] font-semibold text-white">
                {{ product.price }}
                <span class="text-[9px] font-normal text-white/55">
                  {{ t('mockup.currency') }}
                </span>
              </p>
              <p class="truncate rounded-full bg-white/12 px-2 py-1 text-center text-[9px] text-white/80">
                {{ t('mockup.addToCart') }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
