<script setup lang="ts">
const { t } = useI18n()
const { menuOpen } = useNav()
const { headerUi } = useHeaderScroll()

useSectionSpy()
</script>

<template>
  <UiHeader
    v-model:open="menuOpen"
    :title="t('brand')"
    :ui="headerUi"
  >
    <template #left>
      <AppBrandLink />
    </template>

    <AppHeaderNav variant="desktop" />

    <template #right>
      <AppHeaderActions />
    </template>

    <template #body>
      <AppHeaderMenu />
    </template>
  </UiHeader>
</template>
