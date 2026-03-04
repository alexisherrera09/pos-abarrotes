<template>
  <div class="card p-4">
    <h3 class="font-semibold text-slate-800 mb-4">VENTAS POR CATEGORÍA</h3>
    <div class="space-y-2">
      <div
        v-for="cat in categories"
        :key="cat.categoryId"
        class="space-y-1"
      >
        <div class="flex justify-between text-sm">
          <span>{{ cat.name }}</span>
          <span class="font-medium">{{ formatCurrency(cat.total) }} ({{ cat.percentage }}%)</span>
        </div>
        <div class="w-full bg-slate-200 rounded-full h-2">
          <div
            class="bg-primary-600 h-2 rounded-full transition-all"
            :style="{ width: `${cat.percentage}%` }"
          />
        </div>
      </div>
      <div v-if="categories.length === 0" class="text-center py-4 text-slate-400">
        No hay datos disponibles
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { formatCurrency } from '@/utils/formatters'

defineProps<{
  categories: Array<{ categoryId: string; name: string; total: number; percentage: string }>
}>()
</script>
