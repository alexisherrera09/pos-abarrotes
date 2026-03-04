<template>
  <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
    <ProductCard
      v-for="product in products"
      :key="product.id"
      :product="product"
      @click="$emit('product-click', $event)"
    />
  </div>
</template>

<script setup lang="ts">
import type { Product } from '@/types'
import ProductCard from './ProductCard.vue'

defineProps<{
  products: Product[]
}>()

defineEmits<{
  'product-click': [product: Product]
}>()
</script>
