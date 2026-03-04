<template>
  <div class="card p-4">
    <h3 class="font-semibold text-slate-800 mb-4">🎫 TICKETS</h3>
    <div class="space-y-4">
      <AppInput
        v-model="settings.ticket.header"
        label="Encabezado"
        @update:model-value="$emit('update', settings)"
      />
      <AppInput
        v-model="settings.ticket.footer"
        label="Pie de ticket"
        @update:model-value="$emit('update', settings)"
      />
      <label class="flex items-center gap-2">
        <input
          v-model="settings.ticket.autoPrint"
          type="checkbox"
          class="text-primary-600"
          @change="$emit('update', settings)"
        />
        <span>Auto-print</span>
      </label>
      <AppSelect
        v-model="settings.ticket.paperWidth"
        label="Ancho papel"
        :options="paperWidthOptions"
        @update:model-value="$emit('update', settings)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AppSettings } from '@/types'
import AppInput from '@/components/ui/AppInput.vue'
import AppSelect from '@/components/ui/AppSelect.vue'

defineProps<{
  settings: AppSettings
}>()

defineEmits<{
  update: [settings: AppSettings]
}>()

const paperWidthOptions = [
  { value: '58mm', label: '58mm' },
  { value: '80mm', label: '80mm' },
]
</script>
