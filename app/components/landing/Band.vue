<script setup lang="ts">
/**
 * A ticker of what is actually in the box. It stands where a logo wall usually
 * goes, and says something true instead.
 */
const { t } = useI18n()

const items = computed(() => [
  t('band.arabic'),
  t('band.egp'),
  t('band.cod'),
  t('band.domain'),
  t('band.shipping'),
  t('band.themes'),
  t('band.mobile'),
  t('band.bilingual')
])
</script>

<template>
  <section
    class="pt-16 sm:pt-20"
    aria-hidden="true"
  >
    <div class="wrap">
      <div class="marquee-host panel-flat relative overflow-hidden">
        <div class="marquee py-4">
          <ul
            v-for="copy in 2"
            :key="copy"
            class="flex shrink-0 items-center"
          >
            <li
              v-for="item in items"
              :key="item"
              class="flex shrink-0 items-center whitespace-nowrap text-[0.8125rem] text-ink-muted"
            >
              {{ item }}
              <span
                class="mx-6 size-1 rotate-45 bg-dokio-400 sm:mx-8"
                aria-hidden="true"
              />
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
