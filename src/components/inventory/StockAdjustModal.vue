<template>
  <AppModal
    :is-open="isOpen"
    :title="`AJUSTAR STOCK - ${product?.name || ''}`"
    size="sm"
    @close="$emit('close')"
  >
    <div class="space-y-4">
      <div class="p-3 bg-slate-50 rounded-lg">
        <p class="text-sm text-slate-600">Stock actual:</p>
        <p class="text-xl font-bold text-slate-800">{{ product?.stock }} {{ product?.unit }}</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-slate-700 mb-2">
          Tipo de movimiento:
        </label>
        <div class="space-y-2">
          <label class="flex items-center gap-2">
            <input
              v-model="movementType"
              type="radio"
              value="in"
              class="text-primary-600"
            />
            <span>Entrada (compra/reabasto)</span>
          </label>
          <label class="flex items-center gap-2">
            <input
              v-model="movementType"
              type="radio"
              value="out"
              class="text-primary-600"
            />
            <span>Salida (merma/pérdida)</span>
          </label>
          <label class="flex items-center gap-2">
            <input
              v-model="movementType"
              type="radio"
              value="adjustment"
              class="text-primary-600"
            />
            <span>Ajuste (corrección)</span>
          </label>
        </div>
      </div>

      <AppInput
        v-model.number="quantity"
        label="Cantidad"
        type="number"
        step="0.01"
        :min="0"
        required
        :error="errors.quantity"
      />

      <AppInput
        v-model="reason"
        label="Motivo (opcional)"
        placeholder="Ej: Pedido semanal proveedor"
      />

      <div class="p-3 bg-primary-50 rounded-lg">
        <p class="text-sm text-slate-600">Nuevo stock:</p>
        <p class="text-xl font-bold text-primary-600">{{ newStock }} {{ product?.unit }}</p>
      </div>
    </div>

    <template #footer>
      <div class="flex gap-2 justify-end">
        <AppButton variant="secondary" @click="$emit('close')">Cancelar</AppButton>
        <AppButton variant="primary" @click="handleSave">Guardar Ajuste</AppButton>
      </div>
    </template>
  </AppModal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { Product } from '@/types'
import AppModal from '@/components/ui/AppModal.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppButton from '@/components/ui/AppButton.vue'

const props = defineProps<{
  isOpen: boolean
  product: Product | null
}>()

const emit = defineEmits<{
  close: []
  save: [data: { newStock: number; type: 'in' | 'out' | 'adjustment'; quantity: number; reason: string }]
}>()

const movementType = ref<'in' | 'out' | 'adjustment'>('in')
const quantity = ref(0)
const reason = ref('')

const errors = ref({
  quantity: '',
})

const newStock = computed(() => {
  if (!props.product || !quantity.value) return props.product?.stock || 0

  if (movementType.value === 'in') {
    return props.product.stock + quantity.value
  } else if (movementType.value === 'out') {
    return Math.max(0, props.product.stock - quantity.value)
  } else {
    return quantity.value
  }
})

watch(() => props.product, (product) => {
  if (product) {
    movementType.value = 'in'
    quantity.value = 0
    reason.value = ''
    errors.value.quantity = ''
  }
})

const handleSave = () => {
  errors.value.quantity = ''

  if (!quantity.value || quantity.value <= 0) {
    errors.value.quantity = 'Cantidad debe ser mayor a 0'
    return
  }

  emit('save', {
    newStock: newStock.value,
    type: movementType.value,
    quantity: quantity.value,
    reason: reason.value,
  })
}
</script>
