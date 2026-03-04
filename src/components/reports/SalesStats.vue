<template>
  <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
    <AppStatCard
      label="Ventas"
      :value="formatCurrency(totalSales)"
      :change="salesChange"
      :icon="DollarSign"
    />
    <AppStatCard
      label="Transacciones"
      :value="transactions"
      :change="transactionsChange"
      :icon="ShoppingCart"
    />
    <AppStatCard
      label="Ticket Promedio"
      :value="formatCurrency(averageTicket)"
      :change="ticketChange"
      :icon="Receipt"
    />
    <AppStatCard
      label="Utilidad"
      :value="formatCurrency(profit)"
      :change="profitChange"
      :icon="TrendingUp"
    />
  </div>
</template>

<script setup lang="ts">
import { DollarSign, ShoppingCart, Receipt, TrendingUp } from 'lucide-vue-next'
import { formatCurrency } from '@/utils/formatters'
import AppStatCard from '@/components/ui/AppStatCard.vue'

defineProps<{
  totalSales: number
  transactions: number
  averageTicket: number
  profit: number
  salesChange?: number
  transactionsChange?: number
  ticketChange?: number
  profitChange?: number
}>()
</script>
