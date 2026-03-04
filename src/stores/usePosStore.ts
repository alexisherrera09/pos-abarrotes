import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Cart, CartItem, Product } from '@/types'
import { useProductStore } from './useProductStore'
import { useCustomerStore } from './useCustomerStore'

export const usePosStore = defineStore('pos', () => {
  const productStore = useProductStore()
  const customerStore = useCustomerStore()

  const cart = ref<Cart>({
    items: [],
    customerId: undefined,
    generalDiscount: 0,
    subtotal: 0,
    discountAmount: 0,
    total: 0,
  })

  const selectedCategoryId = ref<string | null>(null)
  const searchQuery = ref('')

  const filteredProducts = computed(() => {
    let products: Product[] = productStore.activeProducts

    if (searchQuery.value) {
      products = productStore.searchProducts(searchQuery.value)
    } else if (selectedCategoryId.value) {
      products = productStore.getProductsByCategory(selectedCategoryId.value)
    }

    return products
  })

  const addToCart = (product: Product, quantity: number = 1): void => {
    const existingItem = cart.value.items.find(item => item.productId === product.id)

    if (existingItem) {
      existingItem.quantity += quantity
      existingItem.subtotal = calculateItemSubtotal(existingItem)
    } else {
      const newItem: CartItem = {
        productId: product.id,
        product,
        quantity,
        discount: 0,
        subtotal: product.price * quantity,
      }
      cart.value.items.push(newItem)
    }

    updateCartTotals()
  }

  const removeFromCart = (productId: string): void => {
    const index = cart.value.items.findIndex(item => item.productId === productId)
    if (index > -1) {
      cart.value.items.splice(index, 1)
      updateCartTotals()
    }
  }

  const updateItemQuantity = (productId: string, quantity: number): void => {
    const item = cart.value.items.find(item => item.productId === productId)
    if (item) {
      item.quantity = Math.max(0, quantity)
      if (item.quantity === 0) {
        removeFromCart(productId)
      } else {
        item.subtotal = calculateItemSubtotal(item)
        updateCartTotals()
      }
    }
  }

  const updateItemDiscount = (productId: string, discount: number): void => {
    const item = cart.value.items.find(item => item.productId === productId)
    if (item) {
      item.discount = Math.max(0, Math.min(100, discount))
      item.subtotal = calculateItemSubtotal(item)
      updateCartTotals()
    }
  }

  const setGeneralDiscount = (discount: number): void => {
    cart.value.generalDiscount = Math.max(0, Math.min(50, discount))
    updateCartTotals()
  }

  const setCustomer = (customerId: string | undefined): void => {
    cart.value.customerId = customerId
  }

  const calculateItemSubtotal = (item: CartItem): number => {
    const basePrice = item.product.price * item.quantity
    const itemDiscount = basePrice * (item.discount / 100)
    return basePrice - itemDiscount
  }

  const updateCartTotals = (): void => {
    cart.value.subtotal = cart.value.items.reduce((sum, item) => sum + item.subtotal, 0)
    const generalDiscountAmount = cart.value.subtotal * (cart.value.generalDiscount / 100)
    cart.value.discountAmount = generalDiscountAmount
    cart.value.total = cart.value.subtotal - cart.value.discountAmount
  }

  const clearCart = (): void => {
    cart.value = {
      items: [],
      customerId: undefined,
      generalDiscount: 0,
      subtotal: 0,
      discountAmount: 0,
      total: 0,
    }
  }

  const setCategory = (categoryId: string | null): void => {
    selectedCategoryId.value = categoryId
    searchQuery.value = ''
  }

  const setSearch = (query: string): void => {
    searchQuery.value = query
    selectedCategoryId.value = null
  }

  return {
    cart,
    selectedCategoryId,
    searchQuery,
    filteredProducts,
    addToCart,
    removeFromCart,
    updateItemQuantity,
    updateItemDiscount,
    setGeneralDiscount,
    setCustomer,
    clearCart,
    setCategory,
    setSearch,
  }
})
