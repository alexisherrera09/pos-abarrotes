import { defineStore } from 'pinia'
import { computed } from 'vue'
import type { Customer } from '@/types'
import { useLocalStorage } from '@/composables/useLocalStorage'

const PREFIX = 'pos_'

export const useCustomerStore = defineStore('customer', () => {
  const storage = useLocalStorage<Customer[]>(PREFIX + 'customers', [])

  const customers = computed(() => storage.get())
  const activeCustomers = computed(() => customers.value.filter(c => c.isActive))
  const customersWithCredit = computed(() =>
    activeCustomers.value.filter(c => c.creditLimit > 0)
  )
  const customersWithBalance = computed(() =>
    activeCustomers.value.filter(c => c.balance > 0)
  )

  const getCustomer = (id: string): Customer | undefined => {
    return customers.value.find(c => c.id === id)
  }

  const searchCustomers = (query: string): Customer[] => {
    const lowerQuery = query.toLowerCase()
    return activeCustomers.value.filter(
      c =>
        c.name.toLowerCase().includes(lowerQuery) ||
        c.phone.includes(query) ||
        (c.email && c.email.toLowerCase().includes(lowerQuery))
    )
  }

  const createCustomer = (customer: Omit<Customer, 'id' | 'createdAt' | 'updatedAt'>): Customer => {
    const newCustomer: Customer = {
      ...customer,
      id: `cust-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    const updated = [...customers.value, newCustomer]
    storage.set(updated)
    return newCustomer
  }

  const updateCustomer = (id: string, updates: Partial<Customer>): Customer | null => {
    const updated = customers.value.map(c =>
      c.id === id ? { ...c, ...updates, updatedAt: new Date().toISOString() } : c
    )
    storage.set(updated)
    return updated.find(c => c.id === id) ?? null
  }

  const updateBalance = (id: string, amount: number): Customer | null => {
    const customer = getCustomer(id)
    if (!customer) return null
    return updateCustomer(id, { balance: Math.max(0, customer.balance + amount) })
  }

  const addPoints = (id: string, points: number): Customer | null => {
    const customer = getCustomer(id)
    if (!customer) return null
    return updateCustomer(id, { points: customer.points + points })
  }

  const deleteCustomer = (id: string): boolean => {
    const updated = customers.value.filter(c => c.id !== id)
    storage.set(updated)
    return true
  }

  return {
    customers,
    activeCustomers,
    customersWithCredit,
    customersWithBalance,
    getCustomer,
    searchCustomers,
    createCustomer,
    updateCustomer,
    updateBalance,
    addPoints,
    deleteCustomer,
  }
})
