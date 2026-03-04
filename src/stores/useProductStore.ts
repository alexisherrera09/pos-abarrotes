import { defineStore } from 'pinia'
import { computed } from 'vue'
import type { Product } from '@/types'
import { useLocalStorage } from '@/composables/useLocalStorage'
import { useAuthStore } from './useAuthStore'

const PREFIX = 'pos_'

export const useProductStore = defineStore('product', () => {
  const storage = useLocalStorage<Product[]>(PREFIX + 'products', [])
  const authStore = useAuthStore()

  const products = computed(() => {
    const all = storage.get()
    if (!authStore.currentBranch) return all
    return all.filter(p => p.branchId === authStore.currentBranch!.id)
  })

  const activeProducts = computed(() => products.value.filter(p => p.isActive))
  const lowStockProducts = computed(() =>
    products.value.filter(p => p.stock > 0 && p.stock <= p.minStock)
  )
  const outOfStockProducts = computed(() =>
    products.value.filter(p => p.stock === 0)
  )

  const getProduct = (id: string): Product | undefined => {
    return products.value.find(p => p.id === id)
  }

  const getProductByCode = (code: string): Product | undefined => {
    return products.value.find(p => p.code === code)
  }

  const getProductsByCategory = (categoryId: string): Product[] => {
    return activeProducts.value.filter(p => p.categoryId === categoryId)
  }

  const searchProducts = (query: string): Product[] => {
    const lowerQuery = query.toLowerCase()
    return activeProducts.value.filter(
      p =>
        p.name.toLowerCase().includes(lowerQuery) ||
        p.code.includes(query)
    )
  }

  const createProduct = (product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Product => {
    const newProduct: Product = {
      ...product,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    const allProducts = storage.get()
    const updated = [...allProducts, newProduct]
    storage.set(updated)
    return newProduct
  }

  const updateProduct = (id: string, updates: Partial<Product>): Product | null => {
    const allProducts = storage.get()
    const updated = allProducts.map(p =>
      p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p
    )
    storage.set(updated)
    return updated.find(p => p.id === id) ?? null
  }

  const updateStock = (id: string, quantity: number): Product | null => {
    const product = getProduct(id)
    if (!product) return null
    return updateProduct(id, { stock: quantity })
  }

  const deleteProduct = (id: string): boolean => {
    const allProducts = storage.get()
    const updated = allProducts.filter(p => p.id !== id)
    storage.set(updated)
    return true
  }

  return {
    products,
    activeProducts,
    lowStockProducts,
    outOfStockProducts,
    getProduct,
    getProductByCode,
    getProductsByCategory,
    searchProducts,
    createProduct,
    updateProduct,
    updateStock,
    deleteProduct,
  }
})
