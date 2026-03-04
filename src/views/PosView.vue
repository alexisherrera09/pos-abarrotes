<template>
  <AppLayout title="Punto de Venta">
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[calc(100vh-80px)]">
      <!-- Productos -->
      <div class="lg:col-span-2 flex flex-col overflow-hidden">
        <div class="mb-4">
          <div class="flex gap-2 mb-4">
            <input
              v-model="posStore.searchQuery"
              type="text"
              placeholder="🔍 Buscar producto..."
              class="flex-1 input"
              @input="posStore.setSearch(posStore.searchQuery)"
            />
            <button class="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg">
              📷
            </button>
          </div>
          <CategoryFilter
            :categories="categoryStore.activeCategories"
            :selected-category-id="posStore.selectedCategoryId"
            @select-category="posStore.setCategory"
          />
        </div>
        <div class="flex-1 overflow-y-auto">
          <ProductGrid
            :products="posStore.filteredProducts"
            @product-click="handleProductClick"
          />
        </div>
      </div>

      <!-- Carrito -->
      <div class="lg:col-span-1 overflow-hidden">
        <CartPanel
          :cart="posStore.cart"
          :show-customer-selector="true"
          @update-customer="posStore.setCustomer"
          @update-quantity="handleUpdateQuantity"
          @update-discount="handleUpdateDiscount"
          @update-general-discount="posStore.setGeneralDiscount"
          @remove="posStore.removeFromCart"
          @cancel="handleCancel"
          @checkout="handleCheckout"
        />
      </div>
    </div>

    <!-- Modal de producto a granel -->
    <BulkProductModal
      :is-open="bulkModalOpen"
      :product="selectedProduct"
      @close="bulkModalOpen = false"
      @add="handleAddBulk"
    />

    <!-- Modal de pago -->
    <PaymentModal
      :is-open="paymentModalOpen"
      :total="posStore.cart.total"
      :item-count="posStore.cart.items.length"
      :customer-id="posStore.cart.customerId"
      :customer-name="selectedCustomer?.name"
      :available-credit="availableCredit"
      @close="paymentModalOpen = false"
      @complete="handlePaymentComplete"
    />

    <!-- Confirmación de venta -->
    <SaleConfirmation
      :is-open="confirmationModalOpen"
      :sale="lastSale"
      @close="confirmationModalOpen = false"
      @new-sale="handleNewSale"
    />
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { usePosStore } from '@/stores/usePosStore'
import { useCategoryStore } from '@/stores/useCategoryStore'
import { useCustomerStore } from '@/stores/useCustomerStore'
import { useSaleStore } from '@/stores/useSaleStore'
import { useToast } from '@/composables/useToast'
import AppLayout from '@/components/layout/AppLayout.vue'
import ProductGrid from '@/components/pos/ProductGrid.vue'
import CategoryFilter from '@/components/pos/CategoryFilter.vue'
import CartPanel from '@/components/pos/CartPanel.vue'
import BulkProductModal from '@/components/pos/BulkProductModal.vue'
import PaymentModal from '@/components/pos/PaymentModal.vue'
import SaleConfirmation from '@/components/pos/SaleConfirmation.vue'
import type { Product, Payment } from '@/types'

const posStore = usePosStore()
const categoryStore = useCategoryStore()
const customerStore = useCustomerStore()
const saleStore = useSaleStore()
const toast = useToast()

const bulkModalOpen = ref(false)
const selectedProduct = ref<Product | null>(null)
const paymentModalOpen = ref(false)
const confirmationModalOpen = ref(false)
const lastSale = ref(null as any)

const selectedCustomer = computed(() => {
  if (!posStore.cart.customerId) return null
  return customerStore.getCustomer(posStore.cart.customerId)
})

const availableCredit = computed(() => {
  if (!selectedCustomer.value) return 0
  return Math.max(0, selectedCustomer.value.creditLimit - selectedCustomer.value.balance)
})

const handleProductClick = (product: Product) => {
  const isBulk = product.unit === 'kg' || product.unit === 'g' || product.unit === 'l' || product.unit === 'ml'
  
  if (isBulk) {
    selectedProduct.value = product
    bulkModalOpen.value = true
  } else {
    posStore.addToCart(product, 1)
    toast.success(`${product.name} agregada`)
  }
}

const handleAddBulk = (product: Product, quantity: number) => {
  posStore.addToCart(product, quantity)
  toast.success(`${product.name} agregada`)
}

const handleUpdateQuantity = (productId: string, quantity: number) => {
  posStore.updateItemQuantity(productId, quantity)
}

const handleUpdateDiscount = (productId: string, discount: number) => {
  // Por ahora, abrir modal simple para descuento
  const discountStr = prompt('Ingresa el porcentaje de descuento (0-100):')
  if (discountStr) {
    const discountNum = parseFloat(discountStr)
    if (!isNaN(discountNum) && discountNum >= 0 && discountNum <= 100) {
      posStore.updateItemDiscount(productId, discountNum)
    }
  }
}

const handleCancel = () => {
  if (confirm('¿Cancelar la venta actual?')) {
    posStore.clearCart()
    toast.info('Venta cancelada')
  }
}

const handleCheckout = () => {
  paymentModalOpen.value = true
}

const handlePaymentComplete = (payments: Payment[]) => {
  try {
    const sale = saleStore.createSale(posStore.cart, payments)
    lastSale.value = sale
    paymentModalOpen.value = false
    confirmationModalOpen.value = true
    toast.success(`Venta ${sale.folio} completada`)
  } catch (error) {
    toast.error('Error al procesar la venta')
    console.error(error)
  }
}

const handleNewSale = () => {
  posStore.clearCart()
  confirmationModalOpen.value = false
  toast.info('Nueva venta iniciada')
}
</script>
