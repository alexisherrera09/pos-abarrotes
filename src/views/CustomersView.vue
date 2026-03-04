<template>
  <AppLayout title="Clientes" padding>
    <div class="space-y-4">
      <!-- Estadísticas -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <AppStatCard
          label="Total Clientes"
          :value="customerStore.customers.length"
          :icon="Users"
        />
        <AppStatCard
          label="Con Crédito"
          :value="customerStore.customersWithCredit.length"
          :icon="CreditCard"
        />
        <AppStatCard
          label="Por Cobrar"
          :value="formatCurrency(totalBalance)"
          :icon="DollarSign"
        />
        <AppStatCard
          label="Puntos Totales"
          :value="totalPoints"
          :icon="Star"
        />
      </div>

      <!-- Filtros y acciones -->
      <div class="card p-4">
        <div class="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="🔍 Buscar por nombre/tel..."
            class="input flex-1"
          />
          <AppButton variant="primary" @click="showCustomerForm = true">
            + Nuevo Cliente
          </AppButton>
        </div>
      </div>

      <!-- Lista de clientes -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="customer in filteredCustomers"
          :key="customer.id"
          class="card p-4 cursor-pointer hover:shadow-md transition-shadow"
          @click="handleViewCustomer(customer.id)"
        >
          <div class="flex items-start justify-between mb-3">
            <div>
              <h3 class="font-semibold text-slate-800">{{ customer.name }}</h3>
              <p class="text-sm text-slate-600">📞 {{ formatPhone(customer.phone) }}</p>
            </div>
            <div
              class="w-10 h-10 rounded-full bg-primary-600/10 flex items-center justify-center text-primary-600 font-bold"
            >
              {{ customer.name.charAt(0).toUpperCase() }}
            </div>
          </div>
          <div class="border-t border-slate-200 pt-3 space-y-1">
            <div class="flex justify-between text-sm">
              <span class="text-slate-600">Crédito:</span>
              <span class="font-medium">{{ formatCurrency(customer.creditLimit) }}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-slate-600">Saldo:</span>
              <AppBadge
                :variant="customer.balance > 0 ? 'warning' : 'success'"
              >
                {{ formatCurrency(customer.balance) }}
              </AppBadge>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-slate-600">Puntos:</span>
              <span class="font-medium">⭐ {{ customer.points }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal de cliente -->
    <CustomerForm
      :is-open="showCustomerForm"
      :customer="editingCustomer"
      @close="handleCloseForm"
      @save="handleSaveCustomer"
    />

    <!-- Modal de detalle -->
    <CustomerDetail
      :is-open="showDetailModal"
      :customer-id="selectedCustomerId"
      @close="showDetailModal = false"
      @edit="handleEdit"
    />
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Users, CreditCard, DollarSign, Star } from 'lucide-vue-next'
import { useCustomerStore } from '@/stores/useCustomerStore'
import { formatCurrency, formatPhone } from '@/utils/formatters'
import AppLayout from '@/components/layout/AppLayout.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppStatCard from '@/components/ui/AppStatCard.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
import CustomerForm from '@/components/customers/CustomerForm.vue'
import CustomerDetail from '@/components/customers/CustomerDetail.vue'
import type { Customer } from '@/types'

const customerStore = useCustomerStore()

const searchQuery = ref('')
const showCustomerForm = ref(false)
const editingCustomer = ref<Customer | null>(null)
const showDetailModal = ref(false)
const selectedCustomerId = ref<string | null>(null)

const filteredCustomers = computed(() => {
  if (!searchQuery.value) return customerStore.activeCustomers
  return customerStore.searchCustomers(searchQuery.value)
})

const totalBalance = computed(() => {
  return customerStore.customersWithBalance.reduce((sum, c) => sum + c.balance, 0)
})

const totalPoints = computed(() => {
  return customerStore.customers.reduce((sum, c) => sum + c.points, 0)
})

const handleViewCustomer = (customerId: string) => {
  selectedCustomerId.value = customerId
  showDetailModal.value = true
}

const handleEdit = (customer: Customer) => {
  editingCustomer.value = customer
  showDetailModal.value = false
  showCustomerForm.value = true
}

const handleCloseForm = () => {
  showCustomerForm.value = false
  editingCustomer.value = null
}

const handleSaveCustomer = (customerData: any) => {
  if (editingCustomer.value) {
    customerStore.updateCustomer(editingCustomer.value.id, customerData)
  } else {
    customerStore.createCustomer(customerData)
  }
  handleCloseForm()
}
</script>
