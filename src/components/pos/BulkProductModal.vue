<template>
  <AppModal
    v-if="product"
    :is-open="isOpen && product !== null"
    :title="`${product.name} - ${formatCurrency(product.price)}/${product.unit}`"
    size="sm"
    @close="$emit('close')"
  >
    <div class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-2">
          Cantidad ({{ product.unit }}):
        </label>
        <input
          v-model.number="quantity"
          type="number"
          :min="0.001"
          :max="product.stock"
          step="0.001"
          class="input text-lg text-center"
          @input="calculateTotal"
        />
        <div class="flex gap-2 mt-2">
          <button
            v-for="quick in quickAmounts"
            :key="quick"
            class="flex-1 px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded text-sm transition-colors"
            @click="quantity = quick; calculateTotal()"
          >
            {{ quick }}
          </button>
        </div>
      </div>
      <div class="card p-3 bg-slate-50">
        <div class="flex justify-between text-sm mb-1">
          <span class="text-slate-600">Precio:</span>
          <span>{{ formatCurrency(product.price) }}/{{ product.unit }}</span>
        </div>
        <div class="flex justify-between text-sm mb-1">
          <span class="text-slate-600">Cantidad:</span>
          <span>{{ quantity }} {{ product.unit }}</span>
        </div>
        <div class="border-t border-slate-200 pt-2 mt-2">
          <div class="flex justify-between font-bold">
            <span>Total:</span>
            <span class="text-primary-600">{{ formatCurrency(total) }}</span>
          </div>
        </div>
      </div>
    </div>
    <template #footer>
      <div class="flex gap-2 justify-end">
        <AppButton variant="secondary" @click="$emit('close')">Cancelar</AppButton>
        <AppButton variant="primary" @click="handleAdd">Agregar al carrito</AppButton>
      </div>
    </template>
  </AppModal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { Product } from '@/types'
import { formatCurrency } from '@/utils/formatters'
import AppModal from '@/components/ui/AppModal.vue'
import AppButton from '@/components/ui/AppButton.vue'

const props = defineProps<{
  isOpen: boolean
  product: Product | null
}>()

const emit = defineEmits<{
  close: []
  add: [product: Product, quantity: number]
}>()

const quantity = ref(1)
const total = ref(0)

const quickAmounts = computed(() => {
  if (!props.product) return []
  const unit = props.product.unit
  if (unit === 'kg' || unit === 'l') {
    return [0.5, 1, 1.5, 2, 2.5]
  }
  return [1, 2, 3, 5, 10]
})

watch(() => props.product, (product) => {
  if (product) {
    quantity.value = 1
    calculateTotal()
  }
})

const calculateTotal = () => {
  if (!props.product) return
  total.value = props.product.price * (quantity.value || 0)
}

const handleAdd = () => {
  if (props.product && quantity.value > 0) {
    emit('add', props.product, quantity.value)
    emit('close')
  }
}
</script>
