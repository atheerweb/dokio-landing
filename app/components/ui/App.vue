<script setup lang="ts">
/**
 * UI adapter — swap the underlying component when changing UI packages.
 * App code must use Ui* wrappers, never Nuxt UI (U*) directly.
 *
 * Resolving the package locale here keeps built-in strings (menu toggles,
 * dialog close labels) in the reader's language without leaking the UI
 * package into app code.
 */
import * as uiLocales from '@nuxt/ui/locale'

const { locale } = useI18n()

const uiLocale = computed(() => uiLocales[locale.value as keyof typeof uiLocales] ?? uiLocales.en)
</script>

<template>
  <UApp
    :locale="uiLocale"
    v-bind="$attrs"
  >
    <slot />
  </UApp>
</template>
