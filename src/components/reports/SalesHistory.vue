<template>
  <div class="card p-4">
    <div class="flex justify-between items-center mb-4">
      <h3 class="font-semibold text-slate-800">HISTORIAL DE VENTAS</h3>
      <div class="flex gap-2">
        <AppButton variant="secondary" size="sm">Exportar</AppButton>
        <AppButton variant="secondary" size="sm">Imprimir</AppButton>
      </div>
    </div>
    <div class="overflow-x-auto">
      <AppTable
        :columns="columns"
        :data="formattedSales"
      >
        <template #cell-payment="{ value }">
          {{ getPaymentMethodLabel(value) }}
        </template>
        <template #cell-total="{ value }">
          {{ formatCurrency(value) }}
        </template>
        <template #empty>
          <div class="text-center py-8 text-slate-400">
            No hay ventas registradas
          </div>
        </template>
      </AppTable>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Sale, PaymentMethod } from '@/types'
import { formatCurrency, formatDateTime } from '@/utils/formatters'
import AppTable from '@/components/ui/AppTable.vue'
import AppButton from '@/components/ui/AppButton.vue'

const props = defineProps<{
  sales: Sale[]
}>()

const columns = [
  { key: 'folio', label: 'Folio' },
  { key: 'createdAt', label: 'Fecha/Hora' },
  { key: 'customerName', label: 'Cliente' },
  { key: 'payment', label: 'Pago' },
  { key: 'total', label: 'Total' },
]

const formattedSales = computed(() => {
  return props.sales.map(sale => ({
    folio: sale.folio,
    createdAt: formatDateTime(sale.createdAt),
    customerName: sale.customerName,
    payment: sale.payments[0]?.method || 'cash',
    total: sale.total,
  }))
})

const getPaymentMethodLabel = (method?: PaymentMethod): string => {
  const labels: Record<PaymentMethod, string> = {
    cash: 'Efectivo',
    card: 'Tarjeta',
    transfer: 'Transferencia',
    credit: 'Crédito',
    mixed: 'Mixto',
  }
  return method ? labels[method] : '-'
}
</script>
