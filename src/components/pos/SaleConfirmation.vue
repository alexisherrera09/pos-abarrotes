<template>
  <AppModal
    :is-open="isOpen"
    title="VENTA COMPLETADA"
    size="sm"
    @close="$emit('close')"
  >
    <div class="text-center space-y-4">
      <div class="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto">
        <CheckCircle class="w-10 h-10 text-success" />
      </div>
      <div>
        <p class="text-sm text-slate-600 mb-1">Folio:</p>
        <p class="text-2xl font-bold text-slate-800">{{ sale.folio }}</p>
      </div>
      <div v-if="sale.change !== undefined && sale.change > 0" class="p-3 bg-success/10 rounded-lg">
        <p class="text-sm text-slate-600 mb-1">Cambio:</p>
        <p class="text-xl font-bold text-success">{{ formatCurrency(sale.change) }}</p>
      </div>
      <div class="text-sm text-slate-600">
        <p>Total: {{ formatCurrency(sale.total) }}</p>
        <p v-if="sale.pointsEarned > 0" class="mt-1">
          Puntos ganados: {{ sale.pointsEarned }}
        </p>
      </div>
    </div>
    <template #footer>
      <AppButton variant="primary" class="w-full" @click="$emit('new-sale')">
        Nueva Venta
      </AppButton>
    </template>
  </AppModal>
</template>

<script setup lang="ts">
import { CheckCircle } from 'lucide-vue-next'
import type { Sale } from '@/types'
import { formatCurrency } from '@/utils/formatters'
import AppModal from '@/components/ui/AppModal.vue'
import AppButton from '@/components/ui/AppButton.vue'

defineProps<{
  isOpen: boolean
  sale: Sale | null
}>()

defineEmits<{
  close: []
  'new-sale': []
}>()
</script>
