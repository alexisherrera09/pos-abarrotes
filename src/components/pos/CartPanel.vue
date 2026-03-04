<template>
  <div class="card p-4 h-full flex flex-col">
    <div class="mb-4">
      <h3 class="text-lg font-semibold text-slate-800 mb-2">VENTA ACTUAL</h3>
      <p class="text-sm text-slate-600">{{ cart.items.length }} productos</p>
    </div>

    <CustomerSelector
      v-if="showCustomerSelector"
      :customer-id="cart.customerId"
      @select-customer="handleSelectCustomer"
    />

    <div class="flex-1 overflow-y-auto space-y-2 mb-4">
      <CartItem
        v-for="item in cart.items"
        :key="item.productId"
        :item="item"
        @update-quantity="handleUpdateQuantity(item.productId, $event)"
        @remove="handleRemove(item.productId)"
        @discount="handleDiscount(item.productId)"
      />
      <div v-if="cart.items.length === 0" class="text-center py-8 text-slate-400">
        <ShoppingCart class="w-12 h-12 mx-auto mb-2 opacity-50" />
        <p>El carrito está vacío</p>
      </div>
    </div>

    <div class="border-t border-slate-200 pt-4 space-y-2">
      <div class="flex justify-between text-sm">
        <span class="text-slate-600">Subtotal:</span>
        <span class="font-medium">{{ formatCurrency(cart.subtotal) }}</span>
      </div>
      <div class="flex items-center gap-2">
        <span class="text-sm text-slate-600">Desc. general:</span>
        <input
          v-model.number="generalDiscountInput"
          type="number"
          min="0"
          max="50"
          class="w-16 px-2 py-1 border border-slate-300 rounded text-sm"
          placeholder="0"
          @input="handleGeneralDiscount"
        />
        <span class="text-sm text-slate-600">%</span>
      </div>
      <div v-if="cart.discountAmount > 0" class="flex justify-between text-sm">
        <span class="text-slate-600">Descuento:</span>
        <span class="font-medium text-warning">-{{ formatCurrency(cart.discountAmount) }}</span>
      </div>
      <div class="flex justify-between text-lg font-bold border-t border-slate-200 pt-2 mt-2">
        <span>TOTAL:</span>
        <span class="text-primary-600">{{ formatCurrency(cart.total) }}</span>
      </div>
      <div class="flex gap-2 mt-4">
        <AppButton variant="secondary" class="flex-1" @click="$emit('cancel')">
          CANCELAR
        </AppButton>
        <AppButton
          variant="primary"
          class="flex-1"
          :disabled="cart.items.length === 0"
          @click="$emit('checkout')"
        >
          COBRAR
        </AppButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { ShoppingCart } from 'lucide-vue-next'
import type { Cart } from '@/types'
import { formatCurrency } from '@/utils/formatters'
import AppButton from '@/components/ui/AppButton.vue'
import CartItem from './CartItem.vue'
import CustomerSelector from './CustomerSelector.vue'

const props = defineProps<{
  cart: Cart
  showCustomerSelector?: boolean
}>()

const emit = defineEmits<{
  'update-customer': [customerId: string | undefined]
  'update-quantity': [productId: string, quantity: number]
  'update-discount': [productId: string, discount: number]
  'update-general-discount': [discount: number]
  remove: [productId: string]
  cancel: []
  checkout: []
}>()

const generalDiscountInput = ref(props.cart.generalDiscount)

watch(() => props.cart.generalDiscount, (newVal) => {
  generalDiscountInput.value = newVal
})

const handleSelectCustomer = (customerId: string | undefined) => {
  emit('update-customer', customerId)
}

const handleUpdateQuantity = (productId: string, quantity: number) => {
  emit('update-quantity', productId, quantity)
}

const handleRemove = (productId: string) => {
  emit('remove', productId)
}

const handleDiscount = (productId: string) => {
  emit('update-discount', productId, 0) // Se abrirá modal en el padre
}

const handleGeneralDiscount = () => {
  emit('update-general-discount', generalDiscountInput.value || 0)
}
</script>
