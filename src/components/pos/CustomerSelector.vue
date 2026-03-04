<template>
  <div class="mb-4">
    <label class="block text-sm font-medium text-slate-700 mb-2">Cliente:</label>
    <div class="relative">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Buscar cliente..."
        class="input pr-10"
        @input="handleSearch"
        @focus="showDropdown = true"
      />
      <Search class="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
    </div>
    <div v-if="selectedCustomer" class="mt-2 p-2 bg-primary-50 rounded-lg">
      <div class="flex items-center justify-between">
        <div>
          <p class="font-medium text-slate-800">{{ selectedCustomer.name }}</p>
          <p class="text-xs text-slate-600">
            Puntos: {{ selectedCustomer.points }} | Crédito: {{ formatCurrency(selectedCustomer.creditLimit - selectedCustomer.balance) }}
          </p>
        </div>
        <button
          class="text-slate-400 hover:text-slate-600"
          @click="handleClear"
        >
          <X class="w-4 h-4" />
        </button>
      </div>
    </div>
    <div
      v-if="showDropdown && filteredCustomers.length > 0"
      class="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
    >
      <button
        v-for="customer in filteredCustomers"
        :key="customer.id"
        class="w-full px-4 py-2 text-left hover:bg-slate-50 transition-colors"
        @click="handleSelect(customer.id)"
      >
        <p class="font-medium text-slate-800">{{ customer.name }}</p>
        <p class="text-xs text-slate-600">{{ customer.phone }}</p>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { Search, X } from 'lucide-vue-next'
import { useCustomerStore } from '@/stores/useCustomerStore'
import { formatCurrency } from '@/utils/formatters'

const props = defineProps<{
  customerId?: string
}>()

const emit = defineEmits<{
  'select-customer': [customerId: string | undefined]
}>()

const customerStore = useCustomerStore()
const searchQuery = ref('')
const showDropdown = ref(false)

const selectedCustomer = computed(() => {
  if (!props.customerId) return null
  return customerStore.getCustomer(props.customerId)
})

const filteredCustomers = computed(() => {
  if (!searchQuery.value) return []
  return customerStore.searchCustomers(searchQuery.value).slice(0, 5)
})

const handleSearch = () => {
  showDropdown.value = true
}

const handleSelect = (customerId: string) => {
  emit('select-customer', customerId)
  showDropdown.value = false
  searchQuery.value = ''
}

const handleClear = () => {
  emit('select-customer', undefined)
  searchQuery.value = ''
}

watch(() => props.customerId, () => {
  if (!props.customerId) {
    searchQuery.value = ''
  }
})
</script>
