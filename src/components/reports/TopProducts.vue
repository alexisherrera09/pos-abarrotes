<template>
  <div class="card p-4">
    <h3 class="font-semibold text-slate-800 mb-4">TOP 5 PRODUCTOS</h3>
    <div class="space-y-2">
      <div
        v-for="(item, index) in products"
        :key="item.productId"
        class="flex items-center justify-between p-2 bg-slate-50 rounded"
      >
        <div class="flex items-center gap-2">
          <span class="font-bold text-primary-600">{{ index + 1 }}.</span>
          <span>{{ item.name }}</span>
        </div>
        <span class="font-medium">{{ formatCurrency(item.total) }}</span>
      </div>
      <div v-if="products.length === 0" class="text-center py-4 text-slate-400">
        No hay datos disponibles
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { formatCurrency } from '@/utils/formatters'

defineProps<{
  products: Array<{ productId: string; name: string; total: number }>
}>()
</script>
