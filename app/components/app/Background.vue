<script setup lang="ts">
/**
 * Atmosphere only: a warm light field, slow colour weather, one wide arch of
 * light echoing the brand dome, and specks drifting upward for growth.
 */
const motes = [
  { start: '6%', size: 8, delay: 0, duration: 26, drift: 5, peak: 0.5 },
  { start: '18%', size: 5, delay: 6, duration: 32, drift: -3, peak: 0.4 },
  { start: '27%', size: 11, delay: 13, duration: 29, drift: 6, peak: 0.35 },
  { start: '38%', size: 6, delay: 3, duration: 35, drift: -4, peak: 0.45 },
  { start: '47%', size: 9, delay: 18, duration: 27, drift: 3, peak: 0.4 },
  { start: '58%', size: 5, delay: 9, duration: 33, drift: -5, peak: 0.5 },
  { start: '67%', size: 12, delay: 22, duration: 30, drift: 4, peak: 0.3 },
  { start: '76%', size: 7, delay: 15, duration: 36, drift: -3, peak: 0.45 },
  { start: '86%', size: 6, delay: 2, duration: 28, drift: 5, peak: 0.4 },
  { start: '94%', size: 9, delay: 11, duration: 34, drift: -4, peak: 0.35 }
]
</script>

<template>
  <div
    class="pointer-events-none fixed inset-0 overflow-hidden"
    aria-hidden="true"
  >
    <div class="bg-field absolute inset-0" />
    <div class="bg-aurora absolute inset-0" />
    <div class="bg-dome" />
    <span class="orb orb-a" />
    <span class="orb orb-b" />
    <span class="orb orb-c" />
    <span class="orb orb-highlight" />

    <span
      v-for="(mote, index) in motes"
      :key="index"
      class="mote"
      :style="{
        'inset-inline-start': mote.start,
        'bottom': '-4%',
        'width': `${mote.size}px`,
        'height': `${mote.size}px`,
        '--mote-delay': `-${mote.delay}s`,
        '--mote-duration': `${mote.duration}s`,
        '--mote-x': `${mote.drift}vw`,
        '--mote-peak': mote.peak
      }"
    />

    <div class="bg-grain absolute inset-0" />
  </div>
</template>
