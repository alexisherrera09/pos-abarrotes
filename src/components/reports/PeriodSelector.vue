<template>
  <div class="flex flex-wrap gap-2">
    <button
      v-for="period in periods"
      :key="period.value"
      :class="[
        'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
        selectedPeriod === period.value
          ? 'bg-primary-600 text-white'
          : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200',
      ]"
      @click="$emit('select', period.value)"
    >
      {{ period.label }}
    </button>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  selectedPeriod: string
}>()

defineEmits<{
  select: [period: string]
}>()

const periods = [
  { value: 'today', label: 'Hoy' },
  { value: 'week', label: 'Esta semana' },
  { value: 'month', label: 'Este mes' },
  { value: 'custom', label: 'Personalizado' },
]
</script>
