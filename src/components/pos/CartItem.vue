<template>
  <div class="flex items-start gap-3 p-3 bg-slate-50 rounded-lg">
    <div class="w-12 h-12 bg-slate-200 rounded flex items-center justify-center flex-shrink-0">
      <Package class="w-6 h-6 text-slate-400" />
    </div>
    <div class="flex-1 min-w-0">
      <div class="flex items-start justify-between gap-2">
        <div class="flex-1 min-w-0">
          <h4 class="font-medium text-slate-800 truncate">{{ item.product.name }}</h4>
          <p class="text-sm text-slate-600">
            {{ formatCurrency(item.product.price) }}
            <span v-if="item.product.unit !== 'pza'">/ {{ item.product.unit }}</span>
            <span v-if="item.discount > 0" class="ml-2 text-warning">-{{ item.discount }}%</span>
          </p>
        </div>
        <button
          class="text-slate-400 hover:text-danger transition-colors flex-shrink-0"
          @click="$emit('remove')"
        >
          <Trash2 class="w-4 h-4" />
        </button>
      </div>
      <div class="flex items-center justify-between mt-2">
        <div class="flex items-center gap-2">
          <button
            class="w-8 h-8 rounded border border-slate-300 flex items-center justify-center hover:bg-slate-200 transition-colors"
            @click="decreaseQuantity"
          >
            <Minus class="w-4 h-4" />
          </button>
          <span class="w-12 text-center font-medium">{{ item.quantity }}</span>
          <button
            class="w-8 h-8 rounded border border-slate-300 flex items-center justify-center hover:bg-slate-200 transition-colors"
            @click="increaseQuantity"
          >
            <Plus class="w-4 h-4" />
          </button>
        </div>
        <div class="text-right">
          <p class="font-bold text-slate-800">{{ formatCurrency(item.subtotal) }}</p>
          <button
            class="text-xs text-primary-600 hover:text-primary-700 mt-1"
            @click="$emit('discount')"
          >
            % Descuento
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Minus, Plus, Trash2, Package } from 'lucide-vue-next'
import type { CartItem } from '@/types'
import { formatCurrency } from '@/utils/formatters'

const props = defineProps<{
  item: CartItem
}>()

const emit = defineEmits<{
  'update-quantity': [quantity: number]
  remove: []
  discount: []
}>()

const decreaseQuantity = () => {
  if (props.item.quantity > 1) {
    emit('update-quantity', props.item.quantity - 1)
  } else {
    emit('remove')
  }
}

const increaseQuantity = () => {
  emit('update-quantity', props.item.quantity + 1)
}
</script>
