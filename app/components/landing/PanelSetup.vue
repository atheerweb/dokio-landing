<script setup lang="ts">
/**
 * 01 — a name, a mark, a colour, and the store already exists on the right.
 */
const { t } = useI18n()

const swatches = ['#0136a7', '#0a0d14', '#1f7a5a', '#a3441f', '#6b4fbb']
</script>

<template>
  <SharedPanel
    chrome="app"
    :label="t('demo.setup.title')"
  >
    <div class="grid sm:grid-cols-[1fr_0.85fr]">
      <div class="space-y-5 p-5">
        <div>
          <p class="text-[0.625rem] font-medium text-ink-soft">
            {{ t('demo.setup.storeName') }}
          </p>
          <div class="mt-1.5 flex items-center rounded-md border border-line-strong bg-paper px-2.5 py-2 text-xs text-ink">
            {{ t('demo.setup.storeNameValue') }}
            <span class="ms-0.5 inline-block h-3.5 w-px animate-pulse bg-dokio-700" />
          </div>
        </div>

        <div>
          <p class="text-[0.625rem] font-medium text-ink-soft">
            {{ t('demo.setup.logo') }}
          </p>
          <div class="mt-1.5 flex items-center gap-3 rounded-md border border-dashed border-line-strong bg-canvas px-3 py-3">
            <span class="grid size-9 place-items-center rounded-md bg-paper ring-1 ring-line">
              <AppLogo class="size-5" />
            </span>
            <div class="min-w-0">
              <p class="truncate text-[0.6875rem] font-medium text-ink">
                logo.svg
              </p>
              <p class="text-[0.625rem] text-ink-soft">
                {{ t('demo.setup.logoHint') }}
              </p>
            </div>
            <UiIcon
              name="i-lucide-check"
              class="ms-auto size-3.5 shrink-0 text-emerald-600"
            />
          </div>
        </div>

        <div>
          <p class="text-[0.625rem] font-medium text-ink-soft">
            {{ t('demo.setup.colors') }}
          </p>
          <div class="mt-2 flex gap-2">
            <span
              v-for="(color, index) in swatches"
              :key="color"
              class="size-6 rounded-full"
              :class="index === 0 ? 'ring-2 ring-dokio-700 ring-offset-2 ring-offset-paper' : ''"
              :style="{ backgroundColor: color }"
            />
          </div>
        </div>

        <span class="btn btn-primary h-9 w-full px-3 text-[0.75rem]">
          {{ t('demo.setup.continue') }}
        </span>
      </div>

      <div class="border-t border-line bg-canvas p-5 sm:border-t-0 sm:border-s">
        <p class="flex items-center gap-1.5 text-[0.625rem] font-medium text-ink-soft">
          <span class="live-dot size-1.5 rounded-full bg-emerald-600" />
          {{ t('demo.setup.live') }}
        </p>

        <div class="panel-flat mt-3 overflow-hidden">
          <div class="flex items-center gap-1.5 border-b border-line px-2.5 py-2">
            <AppLogo class="size-3" />
            <p class="truncate text-[0.625rem] font-semibold text-ink">
              {{ t('demo.setup.storeNameValue') }}
            </p>
          </div>
          <div class="aspect-[4/3] bg-[#eef1f8]">
            <img
              src="/products/shirt.png"
              alt=""
              class="size-full object-cover"
              width="240"
              height="180"
              loading="lazy"
              decoding="async"
            >
          </div>
          <div class="space-y-1 p-2.5">
            <p class="truncate text-[0.625rem] text-ink">
              {{ t('demo.products.shirt') }}
            </p>
            <p class="num text-[0.625rem] text-ink-soft">
              640 {{ t('demo.currency') }}
            </p>
            <p class="mt-1.5 rounded-sm bg-dokio-700 py-1 text-center text-[0.5625rem] font-medium text-white">
              {{ t('demo.addToCart') }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </SharedPanel>
</template>
