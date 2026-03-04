<template>
  <AppModal
    :is-open="isOpen"
    :title="`REGISTRAR ABONO - ${customer?.name || ''}`"
    size="sm"
    @close="$emit('close')"
  >
    <div v-if="customer" class="space-y-4">
      <div class="p-3 bg-slate-50 rounded-lg">
        <p class="text-sm text-slate-600">Saldo actual:</p>
        <p class="text-xl font-bold text-slate-800">{{ formatCurrency(customer.balance) }}</p>
      </div>

      <AppInput
        v-model.number="amount"
        label="Monto del abono"
        type="number"
        step="0.01"
        :min="0"
        :max="customer.balance"
        required
        :error="errors.amount"
      />

      <div>
        <label class="block text-sm font-medium text-slate-700 mb-2">Método:</label>
        <div class="space-y-2">
          <label class="flex items-center gap-2">
            <input
              v-model="method"
              type="radio"
              value="cash"
              class="text-primary-600"
            />
            <span>Efectivo</span>
          </label>
          <label class="flex items-center gap-2">
            <input
              v-model="method"
              type="radio"
              value="card"
              class="text-primary-600"
            />
            <span>Tarjeta</span>
          </label>
          <label class="flex items-center gap-2">
            <input
              v-model="method"
              type="radio"
              value="transfer"
              class="text-primary-600"
            />
            <span>Transferencia</span>
          </label>
        </div>
      </div>

      <div class="p-3 bg-primary-50 rounded-lg">
        <p class="text-sm text-slate-600">Nuevo saldo:</p>
        <p class="text-xl font-bold text-primary-600">{{ formatCurrency(newBalance) }}</p>
      </div>
    </div>

    <template #footer>
      <div class="flex gap-2 justify-end">
        <AppButton variant="secondary" @click="$emit('close')">Cancelar</AppButton>
        <AppButton variant="primary" @click="handleSave">Registrar Abono</AppButton>
      </div>
    </template>
  </AppModal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useCustomerStore } from '@/stores/useCustomerStore'
import { useAuthStore } from '@/stores/useAuthStore'
import { useLocalStorage } from '@/composables/useLocalStorage'
import { formatCurrency } from '@/utils/formatters'
import { generateId } from '@/utils/generators'
import AppModal from '@/components/ui/AppModal.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppButton from '@/components/ui/AppButton.vue'
import type { Customer, CustomerPayment } from '@/types'

const props = defineProps<{
  isOpen: boolean
  customer: Customer | null
}>()

const emit = defineEmits<{
  close: []
  save: []
}>()

const customerStore = useCustomerStore()
const authStore = useAuthStore()
const paymentStorage = useLocalStorage<CustomerPayment[]>(`pos_customerPayments`, [])

const amount = ref(0)
const method = ref<'cash' | 'card' | 'transfer'>('cash')

const errors = ref({
  amount: '',
})

const newBalance = computed(() => {
  if (!props.customer) return 0
  return Math.max(0, props.customer.balance - (amount.value || 0))
})

watch(() => props.customer, (customer) => {
  if (customer) {
    amount.value = 0
    method.value = 'cash'
    errors.value.amount = ''
  }
})

const handleSave = () => {
  if (!props.customer) return

  errors.value.amount = ''

  if (!amount.value || amount.value <= 0) {
    errors.value.amount = 'Monto debe ser mayor a 0'
    return
  }

  if (amount.value > props.customer.balance) {
    errors.value.amount = 'Monto no puede ser mayor al saldo'
    return
  }

  const previousBalance = props.customer.balance
  const newBalanceValue = previousBalance - amount.value

  // Actualizar saldo del cliente
  customerStore.updateBalance(props.customer.id, -amount.value)

  // Registrar pago
  const payment: CustomerPayment = {
    id: generateId('payment-'),
    customerId: props.customer.id,
    customerName: props.customer.name,
    amount: amount.value,
    method: method.value,
    previousBalance,
    newBalance: newBalanceValue,
    userId: authStore.currentUser!.id,
    userName: authStore.currentUser!.name,
    branchId: authStore.currentBranch!.id,
    createdAt: new Date().toISOString(),
  }

  const payments = paymentStorage.get()
  paymentStorage.set([...payments, payment])

  emit('save')
}
</script>
