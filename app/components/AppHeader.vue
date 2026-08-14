<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { navItems, activeSection, menuOpen, goToSection } = useNav()

const scrolled = ref(false)

/**
 * Sticky lives in `:ui.root` so Nuxt UI's class merge cannot replace it with
 * `relative`. Frost only after a short scroll so the hero stays clean.
 */
const headerUi = computed(() => ({
  root: [
    'sticky top-0 z-50 transition-[background-color,backdrop-filter,border-color,box-shadow] duration-300',
    scrolled.value
      ? 'bg-white/80 backdrop-blur-xl backdrop-saturate-150 border-b border-dokio-100 shadow-[0_8px_24px_-16px_rgb(15_27_51_/_0.18)]'
      : 'bg-transparent backdrop-blur-none border-b border-transparent shadow-none'
  ].join(' '),
  container: 'max-w-6xl',
  body: 'lg:hidden',
  left: 'lg:flex-1 flex items-center gap-1.5',
  right: 'flex items-center justify-end lg:flex-1 gap-1.5'
}))

function onScroll() {
  scrolled.value = window.scrollY > 24
}

let sectionObserver: IntersectionObserver | undefined

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  sectionObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        activeSection.value = entry.target.id
      }
    }
  }, {
    rootMargin: '-45% 0px -50% 0px'
  })

  for (const item of navItems.value) {
    const el = document.getElementById(item.id)

    if (el) {
      sectionObserver.observe(el)
    }
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  sectionObserver?.disconnect()
})
</script>

<template>
  <UHeader
    v-model:open="menuOpen"
    :title="t('brand')"
    :ui="headerUi"
  >
    <template #left>
      <NuxtLink
        :to="localePath('/')"
        class="flex min-w-0 items-center gap-2.5"
      >
        <AppLogo class="size-9" />
        <span class="text-base font-semibold tracking-tight text-[var(--ink)]">
          {{ t('brand') }}
        </span>
      </NuxtLink>
    </template>

    <nav class="hidden items-center gap-1 lg:flex">
      <a
        v-for="item in navItems"
        :key="item.id"
        :href="`#${item.id}`"
        class="rounded-full px-3 py-1.5 text-sm font-medium transition-colors"
        :class="activeSection === item.id ? 'bg-dokio-50 text-dokio-700' : 'text-[var(--ink-muted)] hover:bg-dokio-50/70 hover:text-[var(--ink)]'"
        @click.prevent="goToSection(item.id)"
      >
        {{ item.label }}
      </a>
    </nav>

    <template #right>
      <StartButton
        size="md"
        class="hidden sm:inline-flex"
      />
      <LangSwitch />
    </template>

    <template #body>
      <nav class="flex flex-col gap-1">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          class="rounded-xl px-3 py-2.5 text-base transition-colors"
          :class="activeSection === item.id ? 'bg-dokio-50 text-dokio-700' : 'text-[var(--ink-muted)] hover:bg-dokio-50/70 hover:text-[var(--ink)]'"
          @click.prevent="goToSection(item.id)"
        >
          {{ item.label }}
        </a>
      </nav>

      <StartButton
        size="md"
        class="mt-5 w-full"
      />
    </template>
  </UHeader>
</template>
