<script setup lang="ts">
const props = withDefaults(defineProps<{
  title?: string
  description?: string
  brand?: string
  dir?: 'ltr' | 'rtl'
}>(), {
  title: 'Dokio — Start selling online in Egypt',
  description: 'The e-commerce platform for Egyptian merchants. Launch a branded store, manage products and orders, and get paid in EGP.',
  brand: 'Dokio',
  dir: 'ltr'
})

const fontFamily = computed(() => 'Cairo')
</script>

<template>
  <div
    class="h-full w-full flex flex-col justify-between"
    :style="{
      backgroundColor: '#eff4fc',
      color: '#0c1424',
      direction: dir,
      fontFamily,
      padding: '64px'
    }"
  >
    <div class="flex items-center">
      <img
        :src="'/dokio-logo.svg'"
        width="56"
        height="56"
        :style="{ borderRadius: '14px', marginInlineEnd: '16px' }"
      >
      <span :style="{ fontSize: '28px', fontWeight: 600, color: '#0c1424' }">
        {{ brand }}
      </span>
    </div>

    <div class="flex flex-col">
      <div :style="{ width: '64px', height: '2px', backgroundColor: '#0136a7', marginBottom: '32px' }" />

      <h1
        :style="{
          fontFamily: 'DGMataryah, Cairo, sans-serif',
          fontSize: '56px',
          fontWeight: 600,
          lineHeight: 1.15,
          letterSpacing: dir === 'rtl' ? '0' : '-0.022em',
          margin: 0,
          color: '#0c1424'
        }"
      >
        {{ title }}
      </h1>

      <p
        :style="{
          fontSize: '26px',
          lineHeight: 1.45,
          color: '#4b5670',
          marginTop: '20px',
          maxWidth: '900px'
        }"
      >
        {{ description }}
      </p>
    </div>

    <p :style="{ fontSize: '22px', fontWeight: 500, color: '#0136a7', margin: 0 }">
      dokio.shop
    </p>
  </div>
</template>
