<template>
  <span
    :class="[
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
      variant === 'success' ? 'bg-success/10 text-success' : '',
      variant === 'warning' ? 'bg-warning/10 text-warning' : '',
      variant === 'danger' ? 'bg-danger/10 text-danger' : '',
      variant === 'info' ? 'bg-primary-600/10 text-primary-600' : '',
      variant === 'default' ? 'bg-slate-200 text-slate-800' : '',
    ]"
  >
    <slot />
  </span>
</template>

<script setup lang="ts">
defineProps<{
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'default'
}>()
</script>
