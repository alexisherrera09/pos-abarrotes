<template>
  <div class="space-y-4">
    <div class="flex justify-between items-center">
      <h3 class="text-lg font-semibold text-slate-800">Categorías</h3>
      <AppButton variant="primary" @click="showForm = true">
        + Nueva Categoría
      </AppButton>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="category in categories"
        :key="category.id"
        class="card p-4 cursor-pointer hover:shadow-md transition-shadow"
        @click="handleEdit(category)"
      >
        <div class="flex items-center justify-between mb-2">
          <h4 class="font-semibold text-slate-800">{{ category.name }}</h4>
          <div
            class="w-8 h-8 rounded"
            :style="{ backgroundColor: category.color }"
          />
        </div>
        <div class="flex items-center justify-between">
          <span class="text-sm text-slate-600">
            {{ getProductCount(category.id) }} productos
          </span>
          <AppBadge :variant="category.isActive ? 'success' : 'danger'">
            {{ category.isActive ? 'Activa' : 'Inactiva' }}
          </AppBadge>
        </div>
      </div>
    </div>

    <CategoryForm
      :is-open="showForm"
      :category="editingCategory"
      @close="handleCloseForm"
      @save="handleSave"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useCategoryStore } from '@/stores/useCategoryStore'
import { useProductStore } from '@/stores/useProductStore'
import AppButton from '@/components/ui/AppButton.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
import CategoryForm from './CategoryForm.vue'
import type { Category } from '@/types'

const categoryStore = useCategoryStore()
const productStore = useProductStore()

const showForm = ref(false)
const editingCategory = ref<Category | null>(null)

const categories = categoryStore.categories

const getProductCount = (categoryId: string): number => {
  return productStore.products.filter(p => p.categoryId === categoryId).length
}

const handleEdit = (category: Category) => {
  editingCategory.value = category
  showForm.value = true
}

const handleCloseForm = () => {
  showForm.value = false
  editingCategory.value = null
}

const handleSave = (categoryData: any) => {
  if (editingCategory.value) {
    categoryStore.updateCategory(editingCategory.value.id, categoryData)
  } else {
    categoryStore.createCategory(categoryData)
  }
  handleCloseForm()
}
</script>
