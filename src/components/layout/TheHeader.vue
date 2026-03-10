<template>
  <header class="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
    <div class="flex items-center gap-4">
      <button
        class="lg:hidden text-slate-700 hover:text-slate-900"
        @click="$emit('toggle-sidebar')"
      >
        <Menu class="w-6 h-6" />
      </button>
      <h1 class="text-lg font-semibold text-slate-800">{{ title }}</h1>
    </div>
    <div class="flex items-center gap-2 sm:gap-4 flex-wrap">
      <VersionInfo />
      <div v-if="currentBranch" class="hidden md:flex items-center gap-2 text-sm text-slate-600">
        <MapPin class="w-4 h-4" />
        <span>{{ currentBranch.name }}</span>
      </div>
      <div class="flex items-center gap-2">
        <div class="text-right hidden sm:block">
          <p class="text-sm font-medium text-slate-800">{{ currentUser?.name }}</p>
          <p class="text-xs text-slate-500">{{ roleLabel }}</p>
        </div>
        <button
          class="p-2 text-slate-600 hover:text-slate-800 transition-colors"
          @click="$emit('logout')"
        >
          <LogOut class="w-5 h-5" />
        </button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { Menu, MapPin, LogOut } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/useAuthStore'
import VersionInfo from '@/components/VersionInfo.vue'

defineProps<{
  title?: string
}>()

defineEmits<{
  'toggle-sidebar': []
  logout: []
}>()

const authStore = useAuthStore()

const currentUser = computed(() => authStore.currentUser)
const currentBranch = computed(() => authStore.currentBranch)

const roleLabel = computed(() => {
  const labels: Record<string, string> = {
    admin: 'Administrador',
    supervisor: 'Supervisor',
    cashier: 'Cajero',
  }
  return labels[currentUser.value?.role || ''] || ''
})
</script>
