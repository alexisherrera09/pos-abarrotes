<template>
  <AppModal
    :is-open="isOpen"
    :title="customer ? customer.name : 'Cliente'"
    size="lg"
    @close="$emit('close')"
  >
    <div v-if="customer" class="space-y-4">
      <div class="grid grid-cols-2 gap-4">
        <div>
          <p class="text-sm text-slate-600">Teléfono</p>
          <p class="font-medium">{{ formatPhone(customer.phone) }}</p>
        </div>
        <div v-if="customer.email">
          <p class="text-sm text-slate-600">Email</p>
          <p class="font-medium">{{ customer.email }}</p>
        </div>
      </div>
      <div v-if="customer.address">
        <p class="text-sm text-slate-600">Dirección</p>
        <p class="font-medium">{{ customer.address }}</p>
      </div>

      <div class="border-t border-slate-200 pt-4">
        <div class="grid grid-cols-3 gap-4">
          <div>
            <p class="text-sm text-slate-600">Crédito</p>
            <p class="text-lg font-bold">{{ formatCurrency(customer.creditLimit) }}</p>
          </div>
          <div>
            <p class="text-sm text-slate-600">Saldo</p>
            <p
              class="text-lg font-bold"
              :class="customer.balance > 0 ? 'text-warning' : 'text-success'"
            >
              {{ formatCurrency(customer.balance) }}
            </p>
          </div>
          <div>
            <p class="text-sm text-slate-600">Puntos</p>
            <p class="text-lg font-bold">⭐ {{ customer.points }}</p>
          </div>
        </div>
      </div>

      <div class="flex gap-2">
        <AppButton variant="primary" @click="handleRegisterPayment">
          Registrar Abono
        </AppButton>
        <AppButton variant="secondary" @click="handleEdit">
          Editar
        </AppButton>
      </div>
    </div>

    <CustomerPaymentModal
      :is-open="showPaymentModal"
      :customer="customer"
      @close="showPaymentModal = false"
      @save="handleSavePayment"
    />
  </AppModal>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useCustomerStore } from '@/stores/useCustomerStore'
import { formatPhone, formatCurrency } from '@/utils/formatters'
import AppModal from '@/components/ui/AppModal.vue'
import AppButton from '@/components/ui/AppButton.vue'
import CustomerPaymentModal from './CustomerPaymentModal.vue'
import type { Customer } from '@/types'

const props = defineProps<{
  isOpen: boolean
  customerId: string | null
}>()

const emit = defineEmits<{
  close: []
  edit: [customer: Customer]
}>()

const customerStore = useCustomerStore()
const showPaymentModal = ref(false)

const customer = computed(() => {
  if (!props.customerId) return null
  return customerStore.getCustomer(props.customerId)
})

const handleRegisterPayment = () => {
  showPaymentModal.value = true
}

const handleEdit = () => {
  if (customer.value) {
    emit('edit', customer.value)
  }
}

const handleSavePayment = () => {
  showPaymentModal.value = false
  // El modal actualiza el saldo automáticamente
}
</script>
