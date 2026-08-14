<script setup lang="ts">
/**
 * UI adapter — swap the underlying component when changing UI packages.
 */
</script>

<template>
  <UButton v-bind="$attrs">
    <template
      v-for="(_, name) in $slots"
      #[name]="slotData"
    >
      <slot
        :name="name"
        v-bind="slotData || {}"
      />
    </template>
  </UButton>
</template>
