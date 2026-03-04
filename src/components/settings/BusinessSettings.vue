<template>
  <div class="card p-4">
    <h3 class="font-semibold text-slate-800 mb-4">🏪 NEGOCIO</h3>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <AppInput
        v-model="settings.business.name"
        label="Nombre"
        @update:model-value="$emit('update', settings)"
      />
      <AppInput
        v-model="settings.business.rfc"
        label="RFC"
        @update:model-value="$emit('update', settings)"
      />
      <AppInput
        v-model="settings.business.address"
        label="Dirección"
        @update:model-value="$emit('update', settings)"
      />
      <AppInput
        v-model="settings.business.phone"
        label="Teléfono"
        @update:model-value="$emit('update', settings)"
      />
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
