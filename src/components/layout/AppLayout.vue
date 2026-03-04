<template>
  <div class="min-h-screen bg-slate-50">
    <TheHeader :title="title" @toggle-sidebar="sidebarOpen = !sidebarOpen" @logout="handleLogout" />
    <TheSidebar :is-open="sidebarOpen" @close="sidebarOpen = false" />
    <main :class="['lg:ml-64 transition-all duration-300', padding ? 'p-4' : '']">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/useAuthStore'
import TheHeader from './TheHeader.vue'
import TheSidebar from './TheSidebar.vue'

defineProps<{
  title?: string
  padding?: boolean
}>()

const router = useRouter()
const authStore = useAuthStore()
// En desktop el sidebar está siempre visible por CSS (lg:translate-x-0)
// En móvil inicia cerrado, se abre con el botón del header
const sidebarOpen = ref(false)

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
}
</script>
