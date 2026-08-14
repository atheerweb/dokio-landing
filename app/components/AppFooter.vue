<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { navItems, goToSection } = useNav()
</script>

<template>
  <UFooter
    class="relative z-10"
    :ui="{
      root: 'bg-transparent border-t border-white/10',
      top: 'px-4 sm:px-6',
      container: 'max-w-6xl px-4 sm:px-6 py-6',
      left: 'flex items-center justify-center lg:justify-start lg:flex-1 gap-x-1.5 mt-3 lg:mt-0 lg:order-1',
      right: 'lg:flex-1 flex items-center justify-center lg:justify-end gap-x-1.5 lg:order-3'
    }"
  >
    <template #top>
      <div class="mx-auto grid max-w-6xl gap-10 py-12 sm:grid-cols-2 sm:py-16 lg:grid-cols-4">
        <div class="lg:col-span-2">
          <NuxtLink
            :to="localePath('/')"
            class="inline-flex items-center gap-2.5"
          >
            <AppLogo class="size-9" />
            <span class="font-semibold">
              {{ t('brand') }}
            </span>
          </NuxtLink>
          <p class="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
            {{ t('footer.tagline') }}
          </p>
        </div>

        <div>
          <p class="text-xs font-semibold text-white/45 rtl:tracking-normal ltr:uppercase ltr:tracking-wide">
            {{ t('footer.explore') }}
          </p>
          <nav class="mt-4 flex flex-col gap-2.5 text-sm">
            <a
              v-for="item in navItems"
              :key="item.id"
              :href="`#${item.id}`"
              class="text-white/70 transition-colors hover:text-white"
              @click.prevent="goToSection(item.id)"
            >
              {{ item.label }}
            </a>
          </nav>
        </div>

        <div class="sm:justify-self-end">
          <StartButton size="md" />
        </div>
      </div>
    </template>

    <template #left>
      <p class="text-sm text-white/55">
        © {{ new Date().getFullYear() }} {{ t('brand') }} · {{ t('footer.rights') }}
      </p>
    </template>
  </UFooter>
</template>
