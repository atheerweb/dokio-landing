<script setup lang="ts">
/**
 * The air the page sits in, matched to the app shell: an icy blue field that
 * lifts toward white behind the first viewport, with two faint cobalt washes
 * giving depth without ever reading as a gradient.
 */
</script>

<template>
  <div
    class="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    aria-hidden="true"
  >
    <div class="absolute inset-0 bg-[linear-gradient(180deg,#f6f9fe_0%,#eff4fc_38%,#e8effa_100%)]" />

    <!-- Brand light entering from the top, the way the dashboard header lifts. -->
    <div class="absolute inset-x-0 top-0 h-[52rem] bg-[radial-gradient(70rem_32rem_at_50%_-14rem,rgb(255_255_255_/_0.95),transparent_70%)]" />
    <div class="absolute inset-x-0 top-0 h-[46rem] bg-[radial-gradient(52rem_24rem_at_18%_-2rem,rgb(1_54_167_/_0.07),transparent_72%)]" />
    <div class="absolute inset-x-0 top-0 h-[46rem] bg-[radial-gradient(46rem_22rem_at_86%_6rem,rgb(46_98_209_/_0.06),transparent_70%)]" />
  </div>
</template>
