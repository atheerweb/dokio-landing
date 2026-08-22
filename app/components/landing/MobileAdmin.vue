<script setup lang="ts">
/**
 * The same dashboard, phone-sized — the way most Egyptian merchants will
 * actually check on their store.
 */
const { t, locale } = useI18n()

const { target, isLive } = useLiveOnView(0.25)

const rows = computed(() => [
  { id: '#1042', name: t('demo.products.bag'), image: '/products/bag.png', total: '1,180', status: t('demo.status.new'), tone: 'bg-dokio-50 text-dokio-700' },
  { id: '#1041', name: t('demo.products.shirt'), image: '/products/shirt.png', total: '640', status: t('demo.status.packed'), tone: 'bg-amber-50 text-amber-700' },
  { id: '#1040', name: t('demo.products.earbuds'), image: '/products/earbuds.png', total: '890', status: t('demo.status.delivered'), tone: 'bg-emerald-50 text-emerald-700' }
])
</script>

<template>
  <div
    ref="target"
    class="mx-auto w-[15rem] rounded-[2.25rem] bg-ink p-2 shadow-[0_2px_4px_rgb(10_13_20_/_0.1),0_32px_64px_-24px_rgb(10_13_20_/_0.4)] sm:w-[16.5rem]"
    :class="isLive ? 'is-live' : ''"
    :dir="locale === 'ar' ? 'rtl' : 'ltr'"
    aria-hidden="true"
  >
    <div class="relative overflow-hidden rounded-[1.75rem] bg-canvas">
      <span class="absolute top-2 left-1/2 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-ink" />

      <div class="bg-paper px-4 pt-8 pb-4">
        <div class="flex items-center gap-2">
          <AppLogo class="size-4" />
          <p class="text-[0.6875rem] font-semibold tracking-tight text-ink">
            {{ t('demo.setup.storeNameValue') }}
          </p>
          <span class="num ms-auto grid size-5 place-items-center rounded-full bg-ink text-[0.5rem] font-medium text-white">
            YE
          </span>
        </div>

        <p class="mt-5 text-[0.625rem] text-ink-soft">
          {{ t('demo.dashboard.revenue') }}
        </p>
        <p class="num mt-1 text-xl font-semibold text-ink">
          48,250
          <span class="text-[0.625rem] font-normal text-ink-soft">{{ t('demo.currency') }}</span>
        </p>

        <div class="mt-4 flex h-12 items-end gap-1">
          <span
            v-for="(bar, index) in [46, 62, 51, 74, 58, 92, 71]"
            :key="index"
            class="bar flex-1 rounded-t-sm"
            :class="index === 5 ? 'bg-dokio-700' : 'bg-dokio-100'"
            :style="{ 'height': `${bar}%`, '--bar-delay': `${index * 70}ms` }"
          />
        </div>
      </div>

      <div class="border-t border-line px-4 py-3">
        <p class="text-[0.625rem] font-medium text-ink-soft">
          {{ t('demo.dashboard.latest') }}
        </p>

        <ul class="mt-2.5 space-y-2">
          <li
            v-for="(row, index) in rows"
            :key="row.id"
            class="stagger-row panel-flat flex items-center gap-2 p-2"
            :style="{ '--row-delay': `${300 + index * 110}ms` }"
          >
            <span class="size-7 shrink-0 overflow-hidden rounded-sm bg-[#eef1f8]">
              <img
                :src="row.image"
                alt=""
                class="size-full object-cover"
                width="56"
                height="56"
                loading="lazy"
                decoding="async"
              >
            </span>
            <div class="min-w-0 flex-1">
              <p class="truncate text-[0.625rem] font-medium text-ink">
                {{ row.name }}
              </p>
              <p class="num text-[0.5625rem] text-ink-soft">
                {{ row.id }}
              </p>
            </div>
            <div class="flex shrink-0 flex-col items-end gap-0.5">
              <span class="num text-[0.625rem] font-medium text-ink">{{ row.total }}</span>
              <span
                class="rounded-full px-1.5 py-px text-[0.5rem] font-medium"
                :class="row.tone"
              >
                {{ row.status }}
              </span>
            </div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>
