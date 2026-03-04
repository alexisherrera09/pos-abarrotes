import { defineStore } from 'pinia'
import { computed } from 'vue'
import type { Sale, Payment, Cart, StockMovement } from '@/types'
import { useLocalStorage } from '@/composables/useLocalStorage'
import { useAuthStore } from './useAuthStore'
import { useProductStore } from './useProductStore'
import { useCustomerStore } from './useCustomerStore'
import { useSettingsStore } from './useSettingsStore'
import { generateFolio, generateId } from '@/utils/generators'

const PREFIX = 'pos_'

export const useSaleStore = defineStore('sale', () => {
  const storage = useLocalStorage<Sale[]>(PREFIX + 'sales', [])
  const counterStorage = useLocalStorage<number>(PREFIX + 'saleCounter', 0)
  const movementStorage = useLocalStorage<StockMovement[]>(PREFIX + 'stockMovements', [])
  const authStore = useAuthStore()
  const productStore = useProductStore()
  const customerStore = useCustomerStore()
  const settingsStore = useSettingsStore()

  const sales = computed(() => storage.get())

  const createSale = (cart: Cart, payments: Payment[]): Sale => {
    const counter = counterStorage.get() + 1
    counterStorage.set(counter)

    const customer = cart.customerId ? customerStore.getCustomer(cart.customerId) : null
    const settings = settingsStore.settings

    // Calcular puntos ganados (solo por parte pagada, no por fiado)
    let pointsEarned = 0
    if (settings.loyalty.enabled && customer) {
      const paidAmount = payments
        .filter(p => p.method !== 'credit')
        .reduce((sum, p) => sum + p.amount, 0)
      pointsEarned = Math.floor(paidAmount / settings.loyalty.pointsPerAmount)
    }

    // Actualizar saldo del cliente si hay crédito
    if (customer) {
      const creditAmount = payments
        .filter(p => p.method === 'credit')
        .reduce((sum, p) => sum + p.amount, 0)
      if (creditAmount > 0) {
        customerStore.updateBalance(customer.id, creditAmount)
      }
      if (pointsEarned > 0) {
        customerStore.addPoints(customer.id, pointsEarned)
      }
    }

    // Actualizar stock de productos y registrar movimientos
    cart.items.forEach(item => {
      const product = productStore.getProduct(item.productId)
      if (product) {
        const previousStock = product.stock
        const quantityToDeduct = item.product.unit === 'kg' || item.product.unit === 'g' || item.product.unit === 'l' || item.product.unit === 'ml'
          ? item.quantity
          : Math.ceil(item.quantity)
        const newStock = previousStock - quantityToDeduct
        
        productStore.updateStock(product.id, newStock)

        // Registrar movimiento de stock
        const movement: StockMovement = {
          id: generateId('movement-'),
          productId: product.id,
          productName: product.name,
          type: 'sale',
          quantity: quantityToDeduct,
          previousStock,
          newStock,
          relatedSaleId: `sale-${Date.now()}`,
          userId: authStore.currentUser!.id,
          userName: authStore.currentUser!.name,
          branchId: authStore.currentBranch!.id,
          createdAt: new Date().toISOString(),
        }

        const movements = movementStorage.get()
        movementStorage.set([...movements, movement])
      }
    })

    const newSale: Sale = {
      id: `sale-${Date.now()}`,
      folio: generateFolio(counter),
      items: cart.items,
      customerId: cart.customerId,
      customerName: customer?.name || 'Público General',
      payments,
      subtotal: cart.subtotal,
      discount: cart.discountAmount,
      total: cart.total,
      cashReceived: payments.find(p => p.method === 'cash')?.amount,
      change: payments.find(p => p.method === 'cash')
        ? (payments.find(p => p.method === 'cash')!.amount - cart.total)
        : undefined,
      status: 'completed',
      userId: authStore.currentUser!.id,
      userName: authStore.currentUser!.name,
      branchId: authStore.currentBranch!.id,
      branchName: authStore.currentBranch!.name,
      pointsEarned,
      createdAt: new Date().toISOString(),
    }

    const updated = [...sales.value, newSale]
    storage.set(updated)

    return newSale
  }

  const getSalesByPeriod = (startDate: Date, endDate: Date): Sale[] => {
    return sales.value.filter(sale => {
      const saleDate = new Date(sale.createdAt)
      return saleDate >= startDate && saleDate <= endDate
    })
  }

  const getSalesByBranch = (branchId: string): Sale[] => {
    return sales.value.filter(sale => sale.branchId === branchId)
  }

  const getSalesByCustomer = (customerId: string): Sale[] => {
    return sales.value.filter(sale => sale.customerId === customerId)
  }

  return {
    sales,
    createSale,
    getSalesByPeriod,
    getSalesByBranch,
    getSalesByCustomer,
  }
})
