import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User, Branch, Session } from '@/types'
import { useLocalStorage } from '@/composables/useLocalStorage'

const PREFIX = 'pos_'

export const useAuthStore = defineStore('auth', () => {
  const session = useLocalStorage<Session | null>(PREFIX + 'session', null)
  const sessionData = ref<Session | null>(session.get())

  const isAuthenticated = computed(() => sessionData.value !== null)
  const currentUser = computed(() => sessionData.value?.user ?? null)
  const currentBranch = computed(() => sessionData.value?.branch ?? null)

  const login = (username: string, password: string, branchId: string): { success: boolean; error?: string } => {
    const users = useLocalStorage<User[]>(PREFIX + 'users', []).get()
    const branches = useLocalStorage<Branch[]>(PREFIX + 'branches', []).get()

    const user = users.find(
      u => u.username === username && u.password === password && u.isActive
    )

    if (!user) {
      return { success: false, error: 'Usuario o contraseña incorrectos' }
    }

    // Validar acceso a sucursal
    if (user.branchId !== 'all' && user.branchId !== branchId) {
      const userBranch = branches.find(b => b.id === user.branchId)
      return {
        success: false,
        error: `Este usuario solo tiene acceso a: ${userBranch?.name || 'sucursal asignada'}`,
      }
    }

    const branch = branches.find(b => b.id === branchId)
    if (!branch) {
      return { success: false, error: 'Sucursal no encontrada' }
    }

    const newSession: Session = {
      userId: user.id,
      user,
      branchId: branch.id,
      branch,
      loginAt: new Date().toISOString(),
    }

    sessionData.value = newSession
    session.set(newSession)

    // Actualizar lastLogin
    const updatedUsers = users.map(u =>
      u.id === user.id ? { ...u, lastLogin: newSession.loginAt, updatedAt: newSession.loginAt } : u
    )
    useLocalStorage<User[]>(PREFIX + 'users', []).set(updatedUsers)

    return { success: true }
  }

  const logout = () => {
    sessionData.value = null
    session.set(null)
  }

  const hasPermission = (requiredRole: 'admin' | 'supervisor' | 'cashier'): boolean => {
    if (!currentUser.value) return false

    const roleHierarchy: Record<string, number> = {
      admin: 3,
      supervisor: 2,
      cashier: 1,
    }

    return roleHierarchy[currentUser.value.role] >= roleHierarchy[requiredRole]
  }

  return {
    isAuthenticated,
    currentUser,
    currentBranch,
    login,
    logout,
    hasPermission,
  }
})
