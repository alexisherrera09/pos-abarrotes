<template>
  <div :class="['card', padding ? 'p-4' : '', customClass]">
    <slot />
  </div>
</template>

<script setup lang="ts">
defineProps<{
  padding?: boolean
  customClass?: string
}>()
</script>
