<template>
  <AppLayout title="Reportes" padding>
    <div class="space-y-4">
      <!-- Selector de período -->
      <div class="card p-4">
        <PeriodSelector :selected-period="selectedPeriod" @select="selectedPeriod = $event" />
      </div>

      <!-- Estadísticas principales -->
      <SalesStats
        :total-sales="totalSales"
        :transactions="filteredSales.length"
        :average-ticket="averageTicket"
        :profit="profit"
        :sales-change="salesChange"
        :transactions-change="transactionsChange"
        :ticket-change="ticketChange"
        :profit-change="profitChange"
      />

      <!-- Gráficas y tablas -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <TopProducts :products="topProducts" />
        <CategorySales :categories="categorySales" />
      </div>

      <!-- Formas de pago -->
      <div class="card p-4">
        <h3 class="font-semibold text-slate-800 mb-4">FORMAS DE PAGO</h3>
        <div class="space-y-2">
          <div
            v-for="payment in paymentMethods"
            :key="payment.method"
            class="flex items-center justify-between p-3 bg-slate-50 rounded"
          >
            <div class="flex items-center gap-2">
              <component :is="payment.icon" class="w-5 h-5" />
              <span>{{ payment.label }}</span>
            </div>
            <div class="text-right">
              <p class="font-medium">{{ formatCurrency(payment.amount) }}</p>
              <p class="text-xs text-slate-600">{{ payment.percentage }}%</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Historial de ventas -->
      <SalesHistory :sales="filteredSales.slice(0, 10)" />
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { DollarSign, CreditCard, Smartphone, FileText } from 'lucide-vue-next'
import { useSaleStore } from '@/stores/useSaleStore'
import { useProductStore } from '@/stores/useProductStore'
import { useCategoryStore } from '@/stores/useCategoryStore'
import { useAuthStore } from '@/stores/useAuthStore'
import { formatCurrency } from '@/utils/formatters'
import type { PaymentMethod } from '@/types'
import AppLayout from '@/components/layout/AppLayout.vue'
import PeriodSelector from '@/components/reports/PeriodSelector.vue'
import SalesStats from '@/components/reports/SalesStats.vue'
import TopProducts from '@/components/reports/TopProducts.vue'
import CategorySales from '@/components/reports/CategorySales.vue'
import SalesHistory from '@/components/reports/SalesHistory.vue'

const saleStore = useSaleStore()
const productStore = useProductStore()
const categoryStore = useCategoryStore()
const authStore = useAuthStore()

const selectedPeriod = ref<'today' | 'week' | 'month' | 'custom'>('today')

const getDateRange = () => {
  const now = new Date()
  const start = new Date()
  const end = new Date()

  if (selectedPeriod.value === 'today') {
    start.setHours(0, 0, 0, 0)
    end.setHours(23, 59, 59, 999)
  } else if (selectedPeriod.value === 'week') {
    start.setDate(now.getDate() - 7)
    start.setHours(0, 0, 0, 0)
  } else if (selectedPeriod.value === 'month') {
    start.setMonth(now.getMonth() - 1)
    start.setHours(0, 0, 0, 0)
  }

  return { start, end }
}

const filteredSales = computed(() => {
  const { start, end } = getDateRange()
  return saleStore.getSalesByPeriod(start, end).filter(
    s => s.branchId === authStore.currentBranch?.id
  )
})

const totalSales = computed(() => {
  return filteredSales.value.reduce((sum, s) => sum + s.total, 0)
})

const averageTicket = computed(() => {
  if (filteredSales.value.length === 0) return 0
  return totalSales.value / filteredSales.value.length
})

const profit = computed(() => {
  return filteredSales.value.reduce((sum, sale) => {
    const itemProfit = sale.items.reduce((itemSum, item) => {
      const product = productStore.getProduct(item.productId)
      if (!product) return itemSum
      return itemSum + ((product.price - product.cost) * item.quantity)
    }, 0)
    return sum + itemProfit
  }, 0)
})

const topProducts = computed(() => {
  const productMap = new Map<string, { name: string; total: number }>()

  filteredSales.value.forEach(sale => {
    sale.items.forEach(item => {
      const product = productStore.getProduct(item.productId)
      if (!product) return

      const current = productMap.get(item.productId) || { name: product.name, total: 0 }
      current.total += item.subtotal
      productMap.set(item.productId, current)
    })
  })

  return Array.from(productMap.entries())
    .map(([productId, data]) => ({ productId, ...data }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 5)
})

const categorySales = computed(() => {
  const categoryMap = new Map<string, { name: string; total: number }>()

  filteredSales.value.forEach(sale => {
    sale.items.forEach(item => {
      const product = productStore.getProduct(item.productId)
      if (!product) return

      const category = categoryStore.getCategory(product.categoryId)
      if (!category) return

      const current = categoryMap.get(product.categoryId) || { name: category.name, total: 0 }
      current.total += item.subtotal
      categoryMap.set(product.categoryId, current)
    })
  })

  const total = Array.from(categoryMap.values()).reduce((sum, c) => sum + c.total, 0)

  return Array.from(categoryMap.entries())
    .map(([categoryId, data]) => ({
      categoryId,
      ...data,
      percentage: total > 0 ? ((data.total / total) * 100).toFixed(1) : '0',
    }))
    .sort((a, b) => b.total - a.total)
})

const paymentMethods = computed(() => {
  const methodMap = new Map<PaymentMethod, number>()

  filteredSales.value.forEach(sale => {
    sale.payments.forEach(payment => {
      const current = methodMap.get(payment.method) || 0
      methodMap.set(payment.method, current + payment.amount)
    })
  })

  const total = Array.from(methodMap.values()).reduce((sum, a) => sum + a, 0)

  const methods = [
    { method: 'cash' as PaymentMethod, label: 'Efectivo', icon: DollarSign },
    { method: 'card' as PaymentMethod, label: 'Tarjeta', icon: CreditCard },
    { method: 'transfer' as PaymentMethod, label: 'Transferencia', icon: Smartphone },
    { method: 'credit' as PaymentMethod, label: 'Crédito/Fiado', icon: FileText },
  ]

  return methods
    .map(m => {
      const amount = methodMap.get(m.method) || 0
      return {
        ...m,
        amount,
        percentage: total > 0 ? ((amount / total) * 100).toFixed(1) : '0',
      }
    })
    .filter(m => m.amount > 0)
})

// Cambios porcentuales (simplificado, comparando con período anterior)
const salesChange = computed(() => 0)
const transactionsChange = computed(() => 0)
const ticketChange = computed(() => 0)
const profitChange = computed(() => 0)
</script>
