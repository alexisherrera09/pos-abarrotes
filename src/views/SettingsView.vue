<template>
  <AppLayout title="Configuración" padding>
    <div class="space-y-6">
      <form @submit.prevent="handleSave" class="space-y-6">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BusinessSettings :settings="settings" @update="settings = $event" />
          <TicketSettings :settings="settings" @update="settings = $event" />
          <InventorySettings :settings="settings" @update="settings = $event" />
          <LoyaltySettings :settings="settings" @update="settings = $event" />
        </div>

        <!-- Respaldos -->
        <div class="card p-4">
          <h3 class="font-semibold text-slate-800 mb-4">💾 RESPALDOS</h3>
          <div class="space-y-4">
            <p class="text-sm text-slate-600">
              Último respaldo: {{ lastBackup || 'Nunca' }}
            </p>
            <div class="flex gap-2">
              <AppButton variant="secondary" @click="handleDownload">
                Descargar
              </AppButton>
              <AppButton variant="primary" @click="handleBackup">
                Crear respaldo
              </AppButton>
              <AppButton variant="secondary" @click="handleRestore">
                Restaurar
              </AppButton>
            </div>
          </div>
        </div>

        <div class="flex justify-end">
          <AppButton variant="primary" type="submit" size="lg">
            💾 GUARDAR CAMBIOS
          </AppButton>
        </div>
      </form>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useSettingsStore } from '@/stores/useSettingsStore'
import { useToast } from '@/composables/useToast'
import AppLayout from '@/components/layout/AppLayout.vue'
import AppButton from '@/components/ui/AppButton.vue'
import BusinessSettings from '@/components/settings/BusinessSettings.vue'
import TicketSettings from '@/components/settings/TicketSettings.vue'
import InventorySettings from '@/components/settings/InventorySettings.vue'
import LoyaltySettings from '@/components/settings/LoyaltySettings.vue'

const settingsStore = useSettingsStore()
const toast = useToast()

const settings = computed(() => settingsStore.settings)
const lastBackup = ref<string | null>(null)

const handleSave = () => {
  settingsStore.updateSettings(settings.value)
  toast.success('Configuración guardada')
}

const handleDownload = () => {
  const data = JSON.stringify(localStorage, null, 2)
  const blob = new Blob([data], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `backup-${new Date().toISOString().split('T')[0]}.json`
  a.click()
  URL.revokeObjectURL(url)
  toast.success('Respaldo descargado')
}

const handleBackup = () => {
  handleDownload()
  lastBackup.value = new Date().toLocaleDateString('es-MX')
  toast.success('Respaldo creado')
}

const handleRestore = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = '.json'
  input.onchange = (e) => {
    const file = (e.target as HTMLInputElement).files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string)
        Object.keys(data).forEach(key => {
          localStorage.setItem(key, data[key])
        })
        toast.success('Respaldo restaurado')
        window.location.reload()
      } catch (error) {
        toast.error('Error al restaurar respaldo')
      }
    }
    reader.readAsText(file)
  }
  input.click()
}
</script>
