<template>
  <button
    :class="[
      'card p-3 text-left transition-all hover:shadow-md',
      isOutOfStock ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:border-primary-600',
    ]"
    :disabled="isOutOfStock"
    @click="handleClick"
  >
    <div class="aspect-square bg-slate-100 rounded-lg mb-2 flex items-center justify-center">
      <Package v-if="!product.image" class="w-12 h-12 text-slate-400" />
      <img v-else :src="product.image" :alt="product.name" class="w-full h-full object-cover rounded-lg" />
    </div>
    <h3 class="font-medium text-sm text-slate-800 line-clamp-2 mb-1">{{ product.name }}</h3>
    <div class="flex items-center justify-between">
      <p class="text-lg font-bold text-primary-600">{{ formatCurrency(product.price) }}</p>
      <AlertTriangle
        v-if="isLowStock && !isOutOfStock"
        class="w-4 h-4 text-warning"
      />
    </div>
    <p class="text-xs text-slate-500 mt-1">
      Stock: {{ product.stock }} {{ product.unit }}
    </p>
    <AppBadge v-if="isOutOfStock" variant="danger" class="mt-2">Agotado</AppBadge>
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Package, AlertTriangle } from 'lucide-vue-next'
import type { Product } from '@/types'
import { formatCurrency } from '@/utils/formatters'
import AppBadge from '@/components/ui/AppBadge.vue'

const props = defineProps<{
  product: Product
}>()

const emit = defineEmits<{
  click: [product: Product]
}>()

const isLowStock = computed(() => props.product.stock > 0 && props.product.stock <= props.product.minStock)
const isOutOfStock = computed(() => props.product.stock === 0)

const handleClick = () => {
  if (!isOutOfStock.value) {
    emit('click', props.product)
  }
}
</script>
