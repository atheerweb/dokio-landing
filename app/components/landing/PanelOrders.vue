<script setup lang="ts">
/**
 * 05 — an order's whole life on one screen, ending at the shipping handoff.
 */
const { t } = useI18n()

const { target, isLive } = useLiveOnView(0.2)

const stages = computed(() => [
  t('demo.status.new'),
  t('demo.status.confirmed'),
  t('demo.status.packed'),
  t('demo.status.shipped'),
  t('demo.status.delivered')
])

const rows = computed(() => [
  {
    id: '#1042',
    city: t('demo.cities.cairo'),
    total: '1,180',
    status: t('demo.status.confirmed'),
    tone: 'bg-dokio-50 text-dokio-700'
  },
  {
    id: '#1041',
    city: t('demo.cities.alexandria'),
    total: '640',
    status: t('demo.status.shipped'),
    tone: 'bg-amber-50 text-amber-700'
  },
  {
    id: '#1040',
    city: t('demo.cities.mansoura'),
    total: '890',
    status: t('demo.status.delivered'),
    tone: 'bg-emerald-50 text-emerald-700'
  }
])
</script>

<template>
  <SharedPanel
    ref="target"
    chrome="app"
    :label="t('demo.orders.title')"
    :class="isLive ? 'is-live' : ''"
  >
    <div class="border-b border-line px-5 py-4">
      <ol class="flex items-center">
        <li
          v-for="(stage, index) in stages"
          :key="stage"
          class="stagger-row flex flex-1 items-center gap-1.5 last:flex-none"
          :style="{ '--row-delay': `${index * 110}ms` }"
        >
          <span
            class="grid size-4 shrink-0 place-items-center rounded-full text-[0.5rem]"
            :class="index <= 1
              ? 'bg-dokio-700 text-white'
              : 'bg-canvas text-ink-soft ring-1 ring-line'"
          >
            <UiIcon
              v-if="index <= 1"
              name="i-lucide-check"
              class="size-2.5"
            />
            <span
              v-else
              class="num"
            >{{ index + 1 }}</span>
          </span>

          <span
            class="hidden truncate text-[0.5625rem] sm:block"
            :class="index <= 1 ? 'font-medium text-ink' : 'text-ink-soft'"
          >
            {{ stage }}
          </span>

          <span
            v-if="index < stages.length - 1"
            class="h-px flex-1"
            :class="index < 1 ? 'bg-dokio-700' : 'bg-line'"
          />
        </li>
      </ol>
    </div>

    <!-- Header and rows share one column template so the columns actually line up. -->
    <div class="grid grid-cols-[3rem_1fr_4.5rem_4.5rem] items-center gap-x-3 border-b border-line px-5 py-2 text-[0.5625rem] font-medium tracking-wide text-ink-soft uppercase">
      <span>{{ t('demo.orders.order') }}</span>
      <span>{{ t('demo.orders.city') }}</span>
      <span class="text-end">{{ t('demo.orders.total') }}</span>
      <span class="text-end">{{ t('demo.orders.state') }}</span>
    </div>

    <ul>
      <li
        v-for="(row, index) in rows"
        :key="row.id"
        class="stagger-row grid grid-cols-[3rem_1fr_4.5rem_4.5rem] items-center gap-x-3 px-5 py-3"
        :class="index > 0 ? 'border-t border-line' : ''"
        :style="{ '--row-delay': `${400 + index * 110}ms` }"
      >
        <span class="num text-[0.6875rem] font-medium text-ink">
          {{ row.id }}
        </span>
        <span class="truncate text-[0.6875rem] text-ink-muted">
          {{ row.city }}
        </span>
        <span class="num text-end text-[0.6875rem] text-ink">
          {{ row.total }}
          <span class="text-[0.5625rem] text-ink-soft">{{ t('demo.currency') }}</span>
        </span>
        <span
          class="justify-self-end rounded-full px-2 py-0.5 text-[0.5625rem] font-medium"
          :class="row.tone"
        >
          {{ row.status }}
        </span>
      </li>
    </ul>

    <div class="flex items-center gap-2.5 border-t border-line bg-canvas px-5 py-3">
      <UiIcon
        name="i-lucide-truck"
        class="size-3.5 shrink-0 text-ink-soft"
      />
      <div class="min-w-0">
        <p class="text-[0.5625rem] text-ink-soft">
          {{ t('demo.orders.carrier') }}
        </p>
        <p class="truncate text-[0.6875rem] font-medium text-ink">
          {{ t('demo.orders.carrierValue') }}
        </p>
      </div>
      <span class="btn btn-outline ms-auto h-7 shrink-0 px-2.5 text-[0.625rem]">
        {{ t('demo.orders.handoff') }}
      </span>
    </div>
  </SharedPanel>
</template>
