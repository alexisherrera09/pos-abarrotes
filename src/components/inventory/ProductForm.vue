<template>
  <AppModal
    :is-open="isOpen"
    :title="product ? 'Editar Producto' : 'Nuevo Producto'"
    size="lg"
    @close="$emit('close')"
  >
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <AppInput
        v-model="form.name"
        label="Nombre del producto"
        required
        :error="errors.name"
      />
      <div class="grid grid-cols-2 gap-4">
        <AppInput
          v-model="form.code"
          label="Código de barras"
          required
          :error="errors.code"
        />
        <AppSelect
          v-model="form.categoryId"
          label="Categoría"
          :options="categoryOptions"
          required
          :error="errors.categoryId"
        />
      </div>
      <div class="grid grid-cols-2 gap-4">
        <AppInput
          v-model.number="form.cost"
          label="Precio de costo"
          type="number"
          step="0.01"
          required
          :error="errors.cost"
        />
        <AppInput
          v-model.number="form.price"
          label="Precio de venta"
          type="number"
          step="0.01"
          required
          :error="errors.price"
        />
      </div>
      <div v-if="margin > 0" class="p-2 bg-slate-50 rounded text-sm">
        📊 Margen: {{ formatCurrency(margin) }} ({{ marginPercent }}%)
      </div>
      <div class="grid grid-cols-2 gap-4">
        <AppInput
          v-model.number="form.stock"
          label="Stock inicial"
          type="number"
          step="0.01"
          required
          :error="errors.stock"
        />
        <AppInput
          v-model.number="form.minStock"
          label="Stock mínimo"
          type="number"
          step="0.01"
          required
          :error="errors.minStock"
        />
      </div>
      <AppSelect
        v-model="form.unit"
        label="Unidad de medida"
        :options="unitOptions"
        required
        :error="errors.unit"
      />
    </form>
    <template #footer>
      <div class="flex gap-2 justify-end">
        <AppButton variant="secondary" @click="$emit('close')">Cancelar</AppButton>
        <AppButton variant="primary" @click="handleSubmit">Guardar Producto</AppButton>
      </div>
    </template>
  </AppModal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useProductStore } from '@/stores/useProductStore'
import { useCategoryStore } from '@/stores/useCategoryStore'
import { useAuthStore } from '@/stores/useAuthStore'
import { formatCurrency } from '@/utils/formatters'
import AppModal from '@/components/ui/AppModal.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import AppButton from '@/components/ui/AppButton.vue'
import type { Product, ProductUnit } from '@/types'

const props = defineProps<{
  isOpen: boolean
  product: Product | null
}>()

const emit = defineEmits<{
  close: []
  save: [productData: any]
}>()

const productStore = useProductStore()
const categoryStore = useCategoryStore()
const authStore = useAuthStore()

const form = ref({
  name: '',
  code: '',
  categoryId: '',
  cost: 0,
  price: 0,
  stock: 0,
  minStock: 0,
  unit: 'pza' as ProductUnit,
})

const errors = ref({
  name: '',
  code: '',
  categoryId: '',
  cost: '',
  price: '',
  stock: '',
  minStock: '',
  unit: '',
})

const categoryOptions = computed(() =>
  categoryStore.activeCategories.map(c => ({ value: c.id, label: c.name }))
)

const unitOptions = [
  { value: 'pza', label: 'Pieza (pza)' },
  { value: 'kg', label: 'Kilogramo (kg)' },
  { value: 'g', label: 'Gramo (g)' },
  { value: 'l', label: 'Litro (l)' },
  { value: 'ml', label: 'Mililitro (ml)' },
]

const margin = computed(() => form.value.price - form.value.cost)
const marginPercent = computed(() => {
  if (form.value.cost === 0) return 0
  return ((margin.value / form.value.cost) * 100).toFixed(2)
})

watch(() => props.product, (product) => {
  if (product) {
    form.value = {
      name: product.name,
      code: product.code,
      categoryId: product.categoryId,
      cost: product.cost,
      price: product.price,
      stock: product.stock,
      minStock: product.minStock,
      unit: product.unit,
    }
  } else {
    form.value = {
      name: '',
      code: '',
      categoryId: '',
      cost: 0,
      price: 0,
      stock: 0,
      minStock: 0,
      unit: 'pza',
    }
  }
  errors.value = {
    name: '',
    code: '',
    categoryId: '',
    cost: '',
    price: '',
    stock: '',
    minStock: '',
    unit: '',
  }
})

const validate = (): boolean => {
  errors.value = {
    name: '',
    code: '',
    categoryId: '',
    cost: '',
    price: '',
    stock: '',
    minStock: '',
    unit: '',
  }

  if (!form.value.name || form.value.name.length < 3) {
    errors.value.name = 'Nombre requerido (mínimo 3 caracteres)'
    return false
  }

  if (!form.value.code) {
    errors.value.code = 'Código requerido'
    return false
  }

  // Verificar código único
  const existing = productStore.getProductByCode(form.value.code)
  if (existing && existing.id !== props.product?.id) {
    errors.value.code = 'Código ya existe'
    return false
  }

  if (!form.value.categoryId) {
    errors.value.categoryId = 'Categoría requerida'
    return false
  }

  if (form.value.cost <= 0) {
    errors.value.cost = 'Costo debe ser mayor a 0'
    return false
  }

  if (form.value.price < form.value.cost) {
    errors.value.price = 'Precio debe ser mayor o igual al costo'
    return false
  }

  if (form.value.stock < 0) {
    errors.value.stock = 'Stock no puede ser negativo'
    return false
  }

  if (form.value.minStock < 0) {
    errors.value.minStock = 'Stock mínimo no puede ser negativo'
    return false
  }

  return true
}

const handleSubmit = () => {
  if (!validate()) return

  const productData = {
    ...form.value,
    branchId: authStore.currentBranch!.id,
    isActive: true,
  }

  emit('save', productData)
}
</script>
