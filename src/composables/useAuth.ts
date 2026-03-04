import { computed } from 'vue'
import { useAuthStore } from '@/stores/useAuthStore'

export function useAuth() {
  const authStore = useAuthStore()

  const isAuthenticated = computed(() => authStore.isAuthenticated)
  const user = computed(() => authStore.currentUser)
  const branch = computed(() => authStore.currentBranch)

  const hasPermission = (requiredRole: 'admin' | 'supervisor' | 'cashier'): boolean => {
    return authStore.hasPermission(requiredRole)
  }

  return {
    isAuthenticated,
    user,
    branch,
    hasPermission,
  }
}
