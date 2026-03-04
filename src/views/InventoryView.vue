<template>
  <AppLayout title="Inventario" padding>
    <div class="space-y-4">
      <!-- Tabs -->
      <div class="flex gap-2 border-b border-slate-200">
        <button
          :class="[
            'px-4 py-2 font-medium transition-colors border-b-2',
            activeTab === 'products'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-slate-600 hover:text-slate-800',
          ]"
          @click="activeTab = 'products'"
        >
          PRODUCTOS
        </button>
        <button
          :class="[
            'px-4 py-2 font-medium transition-colors border-b-2',
            activeTab === 'categories'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-slate-600 hover:text-slate-800',
          ]"
          @click="activeTab = 'categories'"
        >
          CATEGORÍAS
        </button>
        <button
          :class="[
            'px-4 py-2 font-medium transition-colors border-b-2',
            activeTab === 'movements'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-slate-600 hover:text-slate-800',
          ]"
          @click="activeTab = 'movements'"
        >
          MOVIMIENTOS
        </button>
      </div>

      <!-- Tab: Productos -->
      <div v-if="activeTab === 'products'" class="space-y-4">
        <!-- Estadísticas -->
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <AppStatCard
            label="Total Productos"
            :value="productStore.products.length"
            :icon="Package"
          />
          <AppStatCard
            label="Stock Bajo"
            :value="productStore.lowStockProducts.length"
            :icon="AlertTriangle"
            icon-color="text-warning"
            icon-bg-color="bg-warning/10"
          />
          <AppStatCard
            label="Agotados"
            :value="productStore.outOfStockProducts.length"
            :icon="XCircle"
            icon-color="text-danger"
            icon-bg-color="bg-danger/10"
          />
          <AppStatCard
            label="Valor Inventario"
            :value="formatCurrency(inventoryValue)"
            :icon="DollarSign"
          />
        </div>

        <!-- Filtros y acciones -->
      <div class="card p-4">
        <div class="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div class="flex-1 flex gap-2">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="🔍 Buscar..."
              class="input flex-1"
            />
            <AppSelect
              v-model="selectedCategoryId"
              :options="categoryOptions"
              placeholder="Categoría"
              class="w-48"
            />
          </div>
          <AppButton variant="primary" @click="showProductForm = true">
            + Nuevo Producto
          </AppButton>
        </div>
      </div>

      <!-- Tabla de productos -->
      <div class="card overflow-x-auto">
        <table class="w-full">
          <thead class="bg-slate-50">
            <tr>
              <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Producto</th>
              <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Código</th>
              <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Categoría</th>
              <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Costo</th>
              <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Precio</th>
              <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Stock</th>
              <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Estado</th>
              <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Acciones</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200">
            <tr v-for="product in filteredProducts" :key="product.id" class="hover:bg-slate-50">
              <td class="px-4 py-3 text-sm text-slate-800">{{ product.name }}</td>
              <td class="px-4 py-3 text-sm text-slate-600">{{ product.code }}</td>
              <td class="px-4 py-3 text-sm text-slate-600">
                {{ categoryStore.getCategory(product.categoryId)?.name }}
              </td>
              <td class="px-4 py-3 text-sm text-slate-600">{{ formatCurrency(product.cost) }}</td>
              <td class="px-4 py-3 text-sm font-medium text-slate-800">{{ formatCurrency(product.price) }}</td>
              <td class="px-4 py-3 text-sm text-slate-600">
                {{ product.stock }} {{ product.unit }}
              </td>
              <td class="px-4 py-3">
                <AppBadge
                  v-if="product.stock === 0"
                  variant="danger"
                >
                  Agotado
                </AppBadge>
                <AppBadge
                  v-else-if="product.stock <= product.minStock"
                  variant="warning"
                >
                  Stock bajo
                </AppBadge>
                <AppBadge v-else variant="success">OK</AppBadge>
              </td>
              <td class="px-4 py-3">
                <div class="flex gap-2">
                  <button
                    class="text-primary-600 hover:text-primary-700 text-sm"
                    @click="handleEdit(product)"
                  >
                    Editar
                  </button>
                  <button
                    class="text-warning hover:text-warning/80 text-sm"
                    @click="handleAdjustStock(product)"
                  >
                    Ajustar
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      </div>

      <!-- Tab: Categorías -->
      <div v-if="activeTab === 'categories'">
        <CategoryManager />
      </div>

      <!-- Tab: Movimientos -->
      <div v-if="activeTab === 'movements'">
        <StockMovements />
      </div>
    </div>

    <!-- Modal de producto -->
    <ProductForm
      :is-open="showProductForm"
      :product="editingProduct"
      @close="handleCloseForm"
      @save="handleSaveProduct"
    />

    <!-- Modal de ajuste de stock -->
    <StockAdjustModal
      :is-open="showStockModal"
      :product="selectedProduct"
      @close="showStockModal = false"
      @save="handleSaveStock"
    />
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Package, AlertTriangle, XCircle, DollarSign } from 'lucide-vue-next'
import { useProductStore } from '@/stores/useProductStore'
import { useCategoryStore } from '@/stores/useCategoryStore'
import { useAuthStore } from '@/stores/useAuthStore'
import { useLocalStorage } from '@/composables/useLocalStorage'
import { formatCurrency } from '@/utils/formatters'
import { generateId } from '@/utils/generators'
import type { StockMovement } from '@/types'
import AppLayout from '@/components/layout/AppLayout.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import AppStatCard from '@/components/ui/AppStatCard.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
import ProductForm from '@/components/inventory/ProductForm.vue'
import StockAdjustModal from '@/components/inventory/StockAdjustModal.vue'
import CategoryManager from '@/components/inventory/CategoryManager.vue'
import StockMovements from '@/components/inventory/StockMovements.vue'
import type { Product } from '@/types'

const productStore = useProductStore()
const categoryStore = useCategoryStore()
const authStore = useAuthStore()
const movementStorage = useLocalStorage<StockMovement[]>(`pos_stockMovements`, [])

const activeTab = ref<'products' | 'categories' | 'movements'>('products')
const searchQuery = ref('')
const selectedCategoryId = ref('')
const showProductForm = ref(false)
const editingProduct = ref<Product | null>(null)
const showStockModal = ref(false)
const selectedProduct = ref<Product | null>(null)

const categoryOptions = computed(() => [
  { value: '', label: 'Todas' },
  ...categoryStore.activeCategories.map(c => ({ value: c.id, label: c.name })),
])

const filteredProducts = computed(() => {
  let products = productStore.products

  if (searchQuery.value) {
    products = productStore.searchProducts(searchQuery.value)
  }

  if (selectedCategoryId.value) {
    products = products.filter(p => p.categoryId === selectedCategoryId.value)
  }

  return products
})

const inventoryValue = computed(() => {
  return productStore.products.reduce((sum, p) => sum + (p.cost * p.stock), 0)
})

const handleEdit = (product: Product) => {
  editingProduct.value = product
  showProductForm.value = true
}

const handleAdjustStock = (product: Product) => {
  selectedProduct.value = product
  showStockModal.value = true
}

const handleCloseForm = () => {
  showProductForm.value = false
  editingProduct.value = null
}

const handleSaveProduct = (productData: any) => {
  if (editingProduct.value) {
    productStore.updateProduct(editingProduct.value.id, productData)
  } else {
    productStore.createProduct(productData)
  }
  handleCloseForm()
}

const handleSaveStock = (data: { newStock: number; type: 'in' | 'out' | 'adjustment'; quantity: number; reason: string }) => {
  if (selectedProduct.value) {
    const previousStock = selectedProduct.value.stock
    productStore.updateStock(selectedProduct.value.id, data.newStock)

    // Registrar movimiento
    const movement: StockMovement = {
      id: generateId('movement-'),
      productId: selectedProduct.value.id,
      productName: selectedProduct.value.name,
      type: data.type,
      quantity: data.quantity,
      previousStock,
      newStock: data.newStock,
      reason: data.reason || undefined,
      userId: authStore.currentUser!.id,
      userName: authStore.currentUser!.name,
      branchId: authStore.currentBranch!.id,
      createdAt: new Date().toISOString(),
    }

    const movements = movementStorage.get()
    movementStorage.set([...movements, movement])

    showStockModal.value = false
  }
}
</script>
