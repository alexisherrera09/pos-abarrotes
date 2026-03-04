<template>
  <div class="space-y-4">
    <div class="flex justify-between items-center">
      <h3 class="text-lg font-semibold text-slate-800">Movimientos de Stock</h3>
      <div class="flex gap-2">
        <AppSelect
          v-model="filterType"
          :options="typeOptions"
          placeholder="Tipo"
          class="w-40"
        />
        <AppSelect
          v-model="filterProductId"
          :options="productOptions"
          placeholder="Producto"
          class="w-48"
        />
      </div>
    </div>

    <div class="card overflow-x-auto">
      <table class="w-full">
        <thead class="bg-slate-50">
          <tr>
            <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Fecha/Hora</th>
            <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Producto</th>
            <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Tipo</th>
            <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Cantidad</th>
            <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Stock Anterior</th>
            <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Stock Nuevo</th>
            <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Usuario</th>
            <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Motivo</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200">
          <tr
            v-for="movement in filteredMovements"
            :key="movement.id"
            class="hover:bg-slate-50"
          >
            <td class="px-4 py-3 text-sm text-slate-600">
              {{ formatDateTime(movement.createdAt) }}
            </td>
            <td class="px-4 py-3 text-sm text-slate-800">{{ movement.productName }}</td>
            <td class="px-4 py-3 text-sm">
              <AppBadge :variant="getTypeVariant(movement.type)">
                {{ getTypeLabel(movement.type) }}
              </AppBadge>
            </td>
            <td class="px-4 py-3 text-sm font-medium" :class="getQuantityClass(movement.type)">
              {{ movement.type === 'in' ? '+' : '-' }}{{ movement.quantity }}
            </td>
            <td class="px-4 py-3 text-sm text-slate-600">{{ movement.previousStock }}</td>
            <td class="px-4 py-3 text-sm font-medium text-slate-800">{{ movement.newStock }}</td>
            <td class="px-4 py-3 text-sm text-slate-600">{{ movement.userName }}</td>
            <td class="px-4 py-3 text-sm text-slate-600">{{ movement.reason || '-' }}</td>
          </tr>
          <tr v-if="filteredMovements.length === 0">
            <td colspan="8" class="px-4 py-8 text-center text-slate-400">
              No hay movimientos registrados
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useLocalStorage } from '@/composables/useLocalStorage'
import { useProductStore } from '@/stores/useProductStore'
import { formatDateTime } from '@/utils/formatters'
import AppSelect from '@/components/ui/AppSelect.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
import type { StockMovement, StockMovementType } from '@/types'

const PREFIX = 'pos_'
const movementStorage = useLocalStorage<StockMovement[]>(PREFIX + 'stockMovements', [])
const productStore = useProductStore()

const filterType = ref<StockMovementType | ''>('')
const filterProductId = ref('')

const movements = computed(() => movementStorage.get())

const typeOptions = [
  { value: '', label: 'Todos' },
  { value: 'in', label: 'Entrada' },
  { value: 'out', label: 'Salida' },
  { value: 'adjustment', label: 'Ajuste' },
  { value: 'sale', label: 'Venta' },
]

const productOptions = computed(() => [
  { value: '', label: 'Todos' },
  ...productStore.products.map(p => ({ value: p.id, label: p.name })),
])

const filteredMovements = computed(() => {
  let filtered = movements.value

  if (filterType.value) {
    filtered = filtered.filter(m => m.type === filterType.value)
  }

  if (filterProductId.value) {
    filtered = filtered.filter(m => m.productId === filterProductId.value)
  }

  return filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
})

const getTypeLabel = (type: StockMovementType): string => {
  const labels: Record<StockMovementType, string> = {
    in: 'Entrada',
    out: 'Salida',
    adjustment: 'Ajuste',
    sale: 'Venta',
  }
  return labels[type]
}

const getTypeVariant = (type: StockMovementType): 'success' | 'warning' | 'danger' | 'info' | 'default' => {
  const variants: Record<StockMovementType, 'success' | 'warning' | 'danger' | 'info' | 'default'> = {
    in: 'success',
    out: 'warning',
    adjustment: 'info',
    sale: 'default',
  }
  return variants[type]
}

const getQuantityClass = (type: StockMovementType): string => {
  return type === 'in' ? 'text-success' : 'text-warning'
}
</script>
