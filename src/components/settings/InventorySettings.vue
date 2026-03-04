<template>
  <div class="card p-4">
    <h3 class="font-semibold text-slate-800 mb-4">📦 INVENTARIO</h3>
    <div class="space-y-4">
      <label class="flex items-center gap-2">
        <input
          v-model="settings.inventory.lowStockAlerts"
          type="checkbox"
          class="text-primary-600"
          @change="$emit('update', settings)"
        />
        <span>Alertas de stock bajo</span>
      </label>
      <label class="flex items-center gap-2">
        <input
          v-model="settings.inventory.allowNegativeStock"
          type="checkbox"
          class="text-primary-600"
          @change="$emit('update', settings)"
        />
        <span>Permitir stock negativo</span>
      </label>
      <label class="flex items-center gap-2">
        <input
          v-model="settings.inventory.requireBarcode"
          type="checkbox"
          class="text-primary-600"
          @change="$emit('update', settings)"
        />
        <span>Código de barras requerido</span>
      </label>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AppSettings } from '@/types'

defineProps<{
  settings: AppSettings
}>()

defineEmits<{
  update: [settings: AppSettings]
}>()
</script>
