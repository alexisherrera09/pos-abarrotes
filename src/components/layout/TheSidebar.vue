<template>
  <aside
    :class="[
      'fixed left-0 top-0 h-full bg-white border-r border-slate-200 transition-transform duration-300 z-40',
      'w-64',
      // En desktop (lg:) siempre visible, en móvil solo cuando isOpen
      'lg:translate-x-0',
      isOpen ? 'translate-x-0' : '-translate-x-full',
    ]"
  >
    <div class="p-4 border-b border-slate-200">
      <h2 class="text-xl font-bold text-primary-600">🏪 Mi Abarrotes</h2>
    </div>
    <nav class="p-4 space-y-1">
      <router-link
        v-for="item in menuItems"
        :key="item.path"
        :to="item.path"
        :class="[
          'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors',
          $route.path === item.path
            ? 'bg-primary-600 text-white'
            : 'text-slate-700 hover:bg-slate-100',
        ]"
      >
        <component :is="item.icon" class="w-5 h-5" />
        <span>{{ item.label }}</span>
      </router-link>
    </nav>
  </aside>
  <div
    v-if="isOpen"
    class="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
    @click="$emit('close')"
  />
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  UserCog,
  Settings,
} from 'lucide-vue-next'
import { useAuthStore } from '@/stores/useAuthStore'

const props = defineProps<{
  isOpen: boolean
}>()

defineEmits<{
  close: []
}>()

const authStore = useAuthStore()

const menuItems = computed(() => {
  const items = [
    { path: '/pos', label: 'POS', icon: ShoppingCart, roles: ['admin', 'supervisor', 'cashier'] },
    { path: '/inventory', label: 'Inventario', icon: Package, roles: ['admin', 'supervisor'] },
    { path: '/customers', label: 'Clientes', icon: Users, roles: ['admin', 'supervisor', 'cashier'] },
    { path: '/reports', label: 'Reportes', icon: BarChart3, roles: ['admin', 'supervisor'] },
    { path: '/users', label: 'Usuarios', icon: UserCog, roles: ['admin'] },
    { path: '/settings', label: 'Configuración', icon: Settings, roles: ['admin'] },
  ]

  return items.filter(item => {
    if (!authStore.currentUser) return false
    return item.roles.includes(authStore.currentUser.role)
  })
})
</script>
