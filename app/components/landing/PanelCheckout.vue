<script setup lang="ts">
/**
 * 04 — the customer's side of the transaction, with cash on delivery sitting
 * where an Egyptian shopper expects to find it.
 */
const { t } = useI18n()

const methods = computed(() => [
  { icon: 'i-lucide-credit-card', label: t('demo.checkout.card') },
  { icon: 'i-lucide-building-2', label: t('demo.checkout.transfer') },
  { icon: 'i-lucide-banknote', label: t('demo.checkout.cod') }
])
</script>

<template>
  <SharedPanel
    chrome="browser"
    :url="`${t('demo.theme.domainValue')}/checkout`"
  >
    <div class="grid sm:grid-cols-[1fr_0.95fr]">
      <div class="p-5">
        <p class="text-[0.625rem] font-medium text-ink-soft">
          {{ t('demo.checkout.payment') }}
        </p>

        <ul class="mt-2.5 space-y-2">
          <li
            v-for="(method, index) in methods"
            :key="method.label"
            class="flex items-center gap-2.5 rounded-md border px-3 py-2.5"
            :class="index === 2
              ? 'border-dokio-700 bg-dokio-50/60'
              : 'border-line'"
          >
            <span
              class="grid size-3.5 shrink-0 place-items-center rounded-full border"
              :class="index === 2 ? 'border-dokio-700' : 'border-line-strong'"
            >
              <span
                v-if="index === 2"
                class="size-1.5 rounded-full bg-dokio-700"
              />
            </span>
            <UiIcon
              :name="method.icon"
              class="size-3.5 shrink-0"
              :class="index === 2 ? 'text-dokio-700' : 'text-ink-soft'"
            />
            <span
              class="truncate text-[0.6875rem]"
              :class="index === 2 ? 'font-medium text-ink' : 'text-ink-muted'"
            >
              {{ method.label }}
            </span>
          </li>
        </ul>

        <div class="mt-5">
          <p class="text-[0.625rem] font-medium text-ink-soft">
            {{ t('demo.checkout.discount') }}
          </p>
          <div class="mt-1.5 flex items-center gap-2 rounded-md border border-line bg-canvas px-2.5 py-2">
            <span class="num text-[0.6875rem] font-medium tracking-wide text-ink">
              WELCOME
            </span>
            <span class="ms-auto flex items-center gap-1 text-[0.5625rem] font-medium text-emerald-700">
              <UiIcon
                name="i-lucide-check"
                class="size-3"
              />
              {{ t('demo.checkout.applied') }}
            </span>
          </div>
        </div>
      </div>

      <div class="border-t border-line bg-canvas p-5 sm:border-t-0 sm:border-s">
        <div class="flex items-center gap-2.5">
          <span class="size-9 shrink-0 overflow-hidden rounded-md bg-[#eef1f8]">
            <img
              src="/products/bag.png"
              alt=""
              class="size-full object-cover"
              width="72"
              height="72"
              loading="lazy"
              decoding="async"
            >
          </span>
          <div class="min-w-0">
            <p class="truncate text-[0.6875rem] font-medium text-ink">
              {{ t('demo.products.bag') }}
            </p>
            <p class="num text-[0.625rem] text-ink-soft">
              1 × 1,180 {{ t('demo.currency') }}
            </p>
          </div>
        </div>

        <dl class="mt-4 space-y-2 border-t border-line pt-4 text-[0.6875rem]">
          <div class="flex justify-between">
            <dt class="text-ink-soft">
              {{ t('demo.checkout.subtotal') }}
            </dt>
            <dd class="num text-ink">
              1,180
            </dd>
          </div>
          <div class="flex justify-between">
            <dt class="text-ink-soft">
              {{ t('demo.checkout.shipping') }}
            </dt>
            <dd class="num text-ink">
              65
            </dd>
          </div>
          <div class="flex justify-between">
            <dt class="text-ink-soft">
              {{ t('demo.checkout.discount') }}
            </dt>
            <dd class="num text-emerald-700">
              −118
            </dd>
          </div>
          <div class="flex justify-between border-t border-line pt-2.5">
            <dt class="font-medium text-ink">
              {{ t('demo.checkout.total') }}
            </dt>
            <dd class="num text-sm font-semibold text-ink">
              1,127
              <span class="text-[0.5625rem] font-normal text-ink-soft">{{ t('demo.currency') }}</span>
            </dd>
          </div>
        </dl>

        <span class="btn btn-primary mt-4 h-9 w-full px-3 text-[0.75rem]">
          {{ t('demo.checkout.pay') }}
        </span>
      </div>
    </div>
  </SharedPanel>
</template>
