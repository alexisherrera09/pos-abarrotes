import { defineStore } from 'pinia'
import { computed } from 'vue'
import type { Category } from '@/types'
import { useLocalStorage } from '@/composables/useLocalStorage'

const PREFIX = 'pos_'

export const useCategoryStore = defineStore('category', () => {
  const storage = useLocalStorage<Category[]>(PREFIX + 'categories', [])

  const categories = computed(() => storage.get())
  const activeCategories = computed(() => categories.value.filter(c => c.isActive))

  const getCategory = (id: string): Category | undefined => {
    return categories.value.find(c => c.id === id)
  }

  const createCategory = (category: Omit<Category, 'id' | 'createdAt'>): Category => {
    const newCategory: Category = {
      ...category,
      id: `cat-${Date.now()}`,
      createdAt: new Date().toISOString(),
    }
    const updated = [...categories.value, newCategory]
    storage.set(updated)
    return newCategory
  }

  const updateCategory = (id: string, updates: Partial<Category>): Category | null => {
    const updated = categories.value.map(c =>
      c.id === id ? { ...c, ...updates } : c
    )
    storage.set(updated)
    return updated.find(c => c.id === id) ?? null
  }

  const deleteCategory = (id: string): boolean => {
    const updated = categories.value.filter(c => c.id !== id)
    storage.set(updated)
    return true
  }

  return {
    categories,
    activeCategories,
    getCategory,
    createCategory,
    updateCategory,
    deleteCategory,
  }
})
