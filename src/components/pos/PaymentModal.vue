<template>
  <AppModal
    :is-open="isOpen"
    title="PROCESAR PAGO"
    size="lg"
    @close="$emit('close')"
  >
    <div class="space-y-6">
      <div class="text-center p-4 bg-primary-50 rounded-lg">
        <p class="text-sm text-slate-600 mb-1">Total a pagar:</p>
        <p class="text-3xl font-bold text-primary-600">{{ formatCurrency(total) }}</p>
        <p class="text-sm text-slate-600 mt-1">({{ itemCount }} productos)</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-slate-700 mb-2">
          Método de pago:
        </label>
        <div class="grid grid-cols-2 md:grid-cols-5 gap-2">
          <button
            v-for="method in availableMethods"
            :key="method.value"
            :class="[
              'p-3 rounded-lg border-2 transition-colors text-center',
              paymentMethod === method.value
                ? 'border-primary-600 bg-primary-50'
                : 'border-slate-200 hover:border-slate-300',
            ]"
            @click="paymentMethod = method.value"
          >
            <component :is="method.icon" class="w-6 h-6 mx-auto mb-1" />
            <p class="text-xs font-medium">{{ method.label }}</p>
          </button>
        </div>
      </div>

      <!-- Efectivo -->
      <div v-if="paymentMethod === 'cash'" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-2">
            Efectivo recibido:
          </label>
          <input
            v-model.number="cashReceived"
            type="number"
            :min="total"
            step="0.01"
            class="input text-lg"
            placeholder="0.00"
            @input="calculateChange"
          />
          <div class="flex gap-2 mt-2">
            <button
              v-for="quick in quickAmounts"
              :key="quick"
              class="flex-1 px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded text-sm transition-colors"
              @click="cashReceived = quick; calculateChange()"
            >
              {{ formatCurrency(quick) }}
            </button>
          </div>
        </div>
        <div v-if="change >= 0" class="p-3 bg-success/10 border border-success/20 rounded-lg">
          <p class="text-sm font-medium text-success">💰 Cambio: {{ formatCurrency(change) }}</p>
        </div>
        <div v-else class="p-3 bg-danger/10 border border-danger/20 rounded-lg">
          <p class="text-sm font-medium text-danger">Falta: {{ formatCurrency(Math.abs(change)) }}</p>
        </div>
      </div>

      <!-- Mixto -->
      <div v-if="paymentMethod === 'mixed'" class="space-y-4">
        <div class="grid grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Efectivo:</label>
            <input
              v-model.number="mixedPayments.cash"
              type="number"
              min="0"
              step="0.01"
              class="input"
              @input="validateMixed"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Tarjeta:</label>
            <input
              v-model.number="mixedPayments.card"
              type="number"
              min="0"
              step="0.01"
              class="input"
              @input="validateMixed"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-slate-700 mb-2">Crédito:</label>
            <input
              v-model.number="mixedPayments.credit"
              type="number"
              min="0"
              :max="availableCredit"
              step="0.01"
              class="input"
              @input="validateMixed"
            />
          </div>
        </div>
        <div
          :class="[
            'p-3 rounded-lg',
            mixedTotal === total ? 'bg-success/10 border border-success/20' : 'bg-warning/10 border border-warning/20',
          ]"
        >
          <p class="text-sm font-medium" :class="mixedTotal === total ? 'text-success' : 'text-warning'">
            Suma: {{ formatCurrency(mixedTotal) }}
            <span v-if="mixedTotal !== total">
              ({{ mixedTotal > total ? 'sobra' : 'falta' }} {{ formatCurrency(Math.abs(total - mixedTotal)) }})
            </span>
          </p>
        </div>
      </div>

      <!-- Crédito/Fiado -->
      <div v-if="paymentMethod === 'credit'" class="p-4 bg-warning/10 border border-warning/20 rounded-lg">
        <p class="text-sm font-medium text-warning mb-1">
          ⚠️ Se cargará a: {{ customerName }}
        </p>
        <p class="text-xs text-slate-600">Crédito disponible: {{ formatCurrency(availableCredit) }}</p>
        <p class="text-xs text-slate-600">Nuevo saldo: {{ formatCurrency(newBalance) }}</p>
      </div>
    </div>

    <template #footer>
      <div class="flex gap-2 justify-end">
        <AppButton variant="secondary" @click="$emit('close')">Cancelar</AppButton>
        <AppButton
          variant="primary"
          :disabled="!canComplete"
          @click="handleComplete"
        >
          ✓ Completar Venta
        </AppButton>
      </div>
    </template>
  </AppModal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { DollarSign, CreditCard, Smartphone, RefreshCw, FileText } from 'lucide-vue-next'
import { formatCurrency } from '@/utils/formatters'
import AppModal from '@/components/ui/AppModal.vue'
import AppButton from '@/components/ui/AppButton.vue'
import type { PaymentMethod } from '@/types'

const props = defineProps<{
  isOpen: boolean
  total: number
  itemCount: number
  customerId?: string
  customerName?: string
  availableCredit?: number
}>()

const emit = defineEmits<{
  close: []
  complete: [payments: Array<{ method: PaymentMethod; amount: number }>]
}>()

const paymentMethod = ref<PaymentMethod>('cash')
const cashReceived = ref(0)
const change = ref(0)

const mixedPayments = ref({
  cash: 0,
  card: 0,
  credit: 0,
})

const availableMethods = computed(() => {
  const methods = [
    { value: 'cash' as PaymentMethod, label: 'Efectivo', icon: DollarSign },
    { value: 'card' as PaymentMethod, label: 'Tarjeta', icon: CreditCard },
    { value: 'transfer' as PaymentMethod, label: 'Transf.', icon: Smartphone },
    { value: 'mixed' as PaymentMethod, label: 'Mixto', icon: RefreshCw },
  ]

  if (props.customerId && props.availableCredit && props.availableCredit > 0) {
    methods.push({ value: 'credit' as PaymentMethod, label: 'Fiado', icon: FileText })
  }

  return methods
})

const quickAmounts = computed(() => [
  props.total,
  props.total + 50,
  props.total + 100,
  props.total + 500,
  props.total + 1000,
])

const mixedTotal = computed(() => {
  return (mixedPayments.value.cash || 0) +
    (mixedPayments.value.card || 0) +
    (mixedPayments.value.credit || 0)
})

const newBalance = computed(() => {
  if (!props.customerId || !props.availableCredit) return 0
  const creditAmount = paymentMethod.value === 'credit'
    ? props.total
    : (mixedPayments.value.credit || 0)
  return (props.availableCredit - creditAmount) + props.total
})

const canComplete = computed(() => {
  if (paymentMethod.value === 'cash') {
    return cashReceived.value >= props.total
  }
  if (paymentMethod.value === 'mixed') {
    return mixedTotal.value === props.total && mixedPayments.value.credit <= (props.availableCredit || 0)
  }
  if (paymentMethod.value === 'credit') {
    return props.availableCredit && props.total <= props.availableCredit
  }
  return true // card, transfer
})

const calculateChange = () => {
  change.value = (cashReceived.value || 0) - props.total
}

const validateMixed = () => {
  if (mixedPayments.value.credit > (props.availableCredit || 0)) {
    mixedPayments.value.credit = props.availableCredit || 0
  }
}

const handleComplete = () => {
  let payments: Array<{ method: PaymentMethod; amount: number }> = []

  if (paymentMethod.value === 'cash') {
    payments = [{ method: 'cash', amount: cashReceived.value }]
  } else if (paymentMethod.value === 'mixed') {
    payments = [
      { method: 'cash', amount: mixedPayments.value.cash },
      { method: 'card', amount: mixedPayments.value.card },
      { method: 'credit', amount: mixedPayments.value.credit },
    ].filter(p => p.amount > 0)
  } else {
    payments = [{ method: paymentMethod.value, amount: props.total }]
  }

  emit('complete', payments)
}

watch(() => props.isOpen, (isOpen) => {
  if (isOpen) {
    paymentMethod.value = 'cash'
    cashReceived.value = props.total
    change.value = 0
    mixedPayments.value = { cash: 0, card: 0, credit: 0 }
    calculateChange()
  }
})
</script>
