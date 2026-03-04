import { defineStore } from 'pinia'
import { computed } from 'vue'
import type { AppSettings } from '@/types'
import { useLocalStorage } from '@/composables/useLocalStorage'

const PREFIX = 'pos_'

export const useSettingsStore = defineStore('settings', () => {
  const storage = useLocalStorage<AppSettings>(PREFIX + 'settings', {
    business: { name: '', rfc: '', address: '', phone: '' },
    ticket: { header: '', footer: '', autoPrint: false, paperWidth: '80mm' },
    inventory: { lowStockAlerts: true, allowNegativeStock: false, requireBarcode: false },
    loyalty: { enabled: false, pointsPerAmount: 10, amountPerPoint: 1, pointValue: 0.10 },
  })

  const settings = computed(() => storage.get())

  const updateSettings = (updates: Partial<AppSettings>): void => {
    const current = storage.get()
    storage.set({ ...current, ...updates })
  }

  const updateBusiness = (updates: Partial<AppSettings['business']>): void => {
    const current = storage.get()
    storage.set({
      ...current,
      business: { ...current.business, ...updates },
    })
  }

  const updateTicket = (updates: Partial<AppSettings['ticket']>): void => {
    const current = storage.get()
    storage.set({
      ...current,
      ticket: { ...current.ticket, ...updates },
    })
  }

  const updateInventory = (updates: Partial<AppSettings['inventory']>): void => {
    const current = storage.get()
    storage.set({
      ...current,
      inventory: { ...current.inventory, ...updates },
    })
  }

  const updateLoyalty = (updates: Partial<AppSettings['loyalty']>): void => {
    const current = storage.get()
    storage.set({
      ...current,
      loyalty: { ...current.loyalty, ...updates },
    })
  }

  return {
    settings,
    updateSettings,
    updateBusiness,
    updateTicket,
    updateInventory,
    updateLoyalty,
  }
})
