import { defineStore } from 'pinia'
import { computed } from 'vue'
import type { Branch } from '@/types'
import { useLocalStorage } from '@/composables/useLocalStorage'

const PREFIX = 'pos_'

export const useBranchStore = defineStore('branch', () => {
  const storage = useLocalStorage<Branch[]>(PREFIX + 'branches', [])

  const branches = computed(() => storage.get())
  const activeBranches = computed(() => branches.value.filter(b => b.isActive))

  const getBranch = (id: string): Branch | undefined => {
    return branches.value.find(b => b.id === id)
  }

  const createBranch = (branch: Omit<Branch, 'id' | 'createdAt'>): Branch => {
    const newBranch: Branch = {
      ...branch,
      id: `branch-${Date.now()}`,
      createdAt: new Date().toISOString(),
    }
    const updated = [...branches.value, newBranch]
    storage.set(updated)
    return newBranch
  }

  const updateBranch = (id: string, updates: Partial<Branch>): Branch | null => {
    const updated = branches.value.map(b =>
      b.id === id ? { ...b, ...updates } : b
    )
    storage.set(updated)
    return updated.find(b => b.id === id) ?? null
  }

  const deleteBranch = (id: string): boolean => {
    const updated = branches.value.filter(b => b.id !== id)
    storage.set(updated)
    return true
  }

  return {
    branches,
    activeBranches,
    getBranch,
    createBranch,
    updateBranch,
    deleteBranch,
  }
})
