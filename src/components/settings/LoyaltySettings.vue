<template>
  <div class="card p-4">
    <h3 class="font-semibold text-slate-800 mb-4">⭐ PUNTOS</h3>
    <div class="space-y-4">
      <label class="flex items-center gap-2">
        <input
          v-model="settings.loyalty.enabled"
          type="checkbox"
          class="text-primary-600"
          @change="$emit('update', settings)"
        />
        <span>Activar sistema de puntos</span>
      </label>
      <div class="grid grid-cols-2 gap-4">
        <AppInput
          v-model.number="settings.loyalty.pointsPerAmount"
          label="Puntos por $"
          type="number"
          :min="1"
          @update:model-value="$emit('update', settings)"
        />
        <AppInput
          v-model.number="settings.loyalty.pointValue"
          label="Valor del punto"
          type="number"
          step="0.01"
          :min="0"
          @update:model-value="$emit('update', settings)"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AppSettings } from '@/types'
import AppInput from '@/components/ui/AppInput.vue'

defineProps<{
  settings: AppSettings
}>()

defineEmits<{
  update: [settings: AppSettings]
}>()
</script>
