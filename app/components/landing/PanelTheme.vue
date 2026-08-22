<script setup lang="ts">
/**
 * 03 — themes drawn as miniature layouts rather than named products, plus the
 * domain row that makes the store finally feel owned.
 */
const { t } = useI18n()

const palette = ['#0136a7', '#0a0d14', '#f0eade', '#1f7a5a', '#a3441f']

// Each theme is drawn as a miniature storefront rather than a named product.
const themes = [
  { image: '/products/shirt.png', hero: 'wide', cells: 3, align: 'start' },
  { image: '/products/bag.png', hero: 'split', cells: 2, align: 'start' },
  { image: '/products/earbuds.png', hero: 'tall', cells: 2, align: 'center' }
]
</script>

<template>
  <SharedPanel
    chrome="app"
    :label="t('demo.theme.title')"
  >
    <div class="p-5">
      <p class="text-[0.625rem] font-medium text-ink-soft">
        {{ t('demo.theme.themes') }}
      </p>

      <ul class="mt-2.5 grid grid-cols-3 gap-2.5">
        <li
          v-for="(theme, index) in themes"
          :key="index"
          class="relative overflow-hidden rounded-md border bg-paper"
          :class="index === 0 ? 'border-dokio-700 ring-1 ring-dokio-700' : 'border-line'"
        >
          <div class="space-y-1 p-1.5">
            <div
              class="flex items-center gap-1"
              :class="theme.align === 'center' ? 'justify-center' : ''"
            >
              <span class="size-1 rounded-full bg-dokio-700" />
              <span class="h-1 w-3.5 rounded-full bg-ink/25" />
              <span
                v-if="theme.align === 'start'"
                class="ms-auto h-1 w-3 rounded-full bg-ink/10"
              />
            </div>

            <div
              class="overflow-hidden rounded-sm bg-[#eef1f8]"
              :class="theme.hero === 'split' ? 'flex gap-1' : ''"
            >
              <img
                :src="theme.image"
                alt=""
                class="object-cover"
                :class="theme.hero === 'split'
                  ? 'h-9 w-1/2'
                  : theme.hero === 'tall' ? 'h-12 w-full' : 'h-9 w-full'"
                width="120"
                height="90"
                loading="lazy"
                decoding="async"
              >
              <span
                v-if="theme.hero === 'split'"
                class="flex w-1/2 flex-col justify-center gap-1 bg-paper px-1"
              >
                <span class="h-1 w-full rounded-full bg-ink/15" />
                <span class="h-1 w-2/3 rounded-full bg-ink/10" />
                <span class="mt-0.5 h-1.5 w-full rounded-sm bg-dokio-700/80" />
              </span>
            </div>

            <div
              class="grid gap-1"
              :class="theme.cells === 2 ? 'grid-cols-2' : 'grid-cols-3'"
            >
              <span
                v-for="cell in theme.cells"
                :key="cell"
                class="h-3.5 rounded-sm bg-canvas ring-1 ring-line"
              />
            </div>
          </div>

          <p class="num border-t border-line px-1.5 py-1 text-[0.5rem] text-ink-soft">
            {{ t('demo.theme.option') }} 0{{ index + 1 }}
          </p>

          <span
            v-if="index === 0"
            class="absolute top-1 end-1 grid size-3.5 place-items-center rounded-full bg-dokio-700 ring-2 ring-paper"
          >
            <UiIcon
              name="i-lucide-check"
              class="size-2.5 text-white"
            />
          </span>
        </li>
      </ul>

      <div class="mt-5 flex items-center gap-3">
        <p class="text-[0.625rem] font-medium text-ink-soft">
          {{ t('demo.theme.palette') }}
        </p>
        <div class="flex gap-1.5">
          <span
            v-for="(color, index) in palette"
            :key="color"
            class="size-4 rounded-full ring-1 ring-ink/10"
            :class="index === 0 ? 'ring-2 ring-dokio-700' : ''"
            :style="{ backgroundColor: color }"
          />
        </div>
      </div>

      <div class="mt-5 flex items-center gap-2.5 rounded-md border border-line bg-canvas px-3 py-2.5">
        <UiIcon
          name="i-lucide-globe"
          class="size-3.5 shrink-0 text-ink-soft"
        />
        <div class="min-w-0">
          <p class="text-[0.5625rem] text-ink-soft">
            {{ t('demo.theme.domain') }}
          </p>
          <p
            class="num truncate text-[0.6875rem] font-medium text-ink"
            dir="ltr"
          >
            {{ t('demo.theme.domainValue') }}
          </p>
        </div>
        <span class="ms-auto flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[0.5625rem] font-medium text-emerald-700">
          <span class="size-1 rounded-full bg-emerald-600" />
          {{ t('demo.theme.connected') }}
        </span>
      </div>
    </div>
  </SharedPanel>
</template>
