<template>
  <div class="flex flex-wrap gap-2 mb-4">
    <button
      :class="[
        'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
        selectedCategoryId === null
          ? 'bg-primary-600 text-white'
          : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200',
      ]"
      @click="$emit('select-category', null)"
    >
      Todos
    </button>
    <button
      v-for="category in categories"
      :key="category.id"
      :class="[
        'px-4 py-2 rounded-lg text-sm font-medium transition-colors',
        selectedCategoryId === category.id
          ? 'text-white'
          : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200',
      ]"
      :style="
        selectedCategoryId === category.id
          ? { backgroundColor: category.color }
          : {}
      "
      @click="$emit('select-category', category.id)"
    >
      {{ category.name }}
    </button>
  </div>
</template>

<script setup lang="ts">
import type { Category } from '@/types'

defineProps<{
  categories: Category[]
  selectedCategoryId: string | null
}>()

defineEmits<{
  'select-category': [categoryId: string | null]
}>()
</script>
