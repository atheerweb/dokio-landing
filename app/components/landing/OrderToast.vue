<script setup lang="ts">
/**
 * An order landing while the page is still settling — the product's whole
 * promise in one small card. Illustrative, so it stays out of the a11y tree.
 */
const { t, locale } = useI18n()
</script>

<template>
  <div
    class="rise panel flex items-center gap-3 px-3.5 py-3 sm:gap-4 sm:px-4"
    style="--rise-delay: 1100ms"
    :dir="locale === 'ar' ? 'rtl' : 'ltr'"
    aria-hidden="true"
  >
    <span class="size-9 shrink-0 overflow-hidden rounded-md bg-[#eef1f8] sm:size-10">
      <img
        src="/products/bag.png"
        alt=""
        class="size-full object-cover"
        width="80"
        height="80"
        loading="lazy"
        decoding="async"
      >
    </span>

    <div class="min-w-0">
      <p class="flex items-center gap-1.5 text-[0.625rem] font-medium text-emerald-700">
        <span class="live-dot size-1.5 rounded-full bg-emerald-600" />
        {{ t('demo.status.new') }} — {{ t('demo.orders.order') }}
        <span class="num text-ink-soft">#1042</span>
      </p>
      <p class="mt-1 truncate text-xs font-medium text-ink">
        {{ t('demo.products.bag') }}
      </p>
    </div>

    <p class="num ms-auto shrink-0 ps-2 text-xs font-medium text-ink">
      1,180 <span class="text-ink-soft">{{ t('demo.currency') }}</span>
    </p>
  </div>
</template>
