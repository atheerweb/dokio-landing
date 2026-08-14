<script setup lang="ts">
withDefaults(defineProps<{
  title?: string
  description?: string
  brand?: string
  dir?: 'ltr' | 'rtl'
}>(), {
  title: 'Dokio — Build your online store in Egypt',
  description: 'Build your online store in Egypt, easily with Dokio. Manage products, orders, and payments in one place.',
  brand: 'Dokio',
  dir: 'ltr'
})
</script>

<template>
  <div
    class="h-full w-full flex flex-col justify-between"
    :style="{
      backgroundColor: '#01133f',
      color: '#ffffff',
      direction: dir,
      fontFamily: 'Rubik',
      padding: '64px'
    }"
  >
    <div class="flex items-center">
      <img
        src="/logo.png"
        width="64"
        height="64"
        :style="{
          borderRadius: '18px',
          marginInlineEnd: '16px'
        }"
      >
      <span :style="{ fontSize: '28px', fontWeight: 600 }">
        {{ brand }}
      </span>
    </div>

    <div class="flex flex-col">
      <h1
        :style="{
          fontSize: '52px',
          fontWeight: 600,
          lineHeight: 1.15,
          margin: 0
        }"
      >
        {{ title }}
      </h1>
      <p
        :style="{
          fontSize: '26px',
          lineHeight: 1.4,
          color: 'rgba(255,255,255,0.8)',
          marginTop: '20px',
          maxWidth: '920px'
        }"
      >
        {{ description }}
      </p>
    </div>

    <p
      :style="{
        fontSize: '24px',
        fontWeight: 400,
        color: '#aec9f7',
        margin: 0
      }"
    >
      dokio.shop
    </p>
  </div>
</template>
