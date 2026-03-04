import { defineStore } from 'pinia'
import { computed } from 'vue'
import type { User } from '@/types'
import { useLocalStorage } from '@/composables/useLocalStorage'

const PREFIX = 'pos_'

export const useUserStore = defineStore('user', () => {
  const storage = useLocalStorage<User[]>(PREFIX + 'users', [])

  const users = computed(() => storage.get())
  const activeUsers = computed(() => users.value.filter(u => u.isActive))

  const getUser = (id: string): User | undefined => {
    return users.value.find(u => u.id === id)
  }

  const createUser = (user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): User => {
    const newUser: User = {
      ...user,
      id: `user-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    const updated = [...users.value, newUser]
    storage.set(updated)
    return newUser
  }

  const updateUser = (id: string, updates: Partial<User>): User | null => {
    const updated = users.value.map(u =>
      u.id === id ? { ...u, ...updates, updatedAt: new Date().toISOString() } : u
    )
    storage.set(updated)
    return updated.find(u => u.id === id) ?? null
  }

  const deleteUser = (id: string): boolean => {
    const updated = users.value.filter(u => u.id !== id)
    storage.set(updated)
    return true
  }

  return {
    users,
    activeUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser,
  }
})
