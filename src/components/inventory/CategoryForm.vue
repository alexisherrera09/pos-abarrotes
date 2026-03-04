<template>
  <AppModal
    :is-open="isOpen"
    :title="category ? 'Editar Categoría' : 'Nueva Categoría'"
    size="sm"
    @close="$emit('close')"
  >
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <AppInput
        v-model="form.name"
        label="Nombre de la categoría"
        required
        :error="errors.name"
      />
      <div>
        <label class="block text-sm font-medium text-slate-700 mb-2">
          Color:
        </label>
        <div class="grid grid-cols-6 gap-2">
          <button
            v-for="color in colorOptions"
            :key="color"
            type="button"
            :class="[
              'w-10 h-10 rounded border-2 transition-all',
              form.color === color ? 'border-slate-800 scale-110' : 'border-slate-300',
            ]"
            :style="{ backgroundColor: color }"
            @click="form.color = color"
          />
        </div>
        <input
          v-model="form.color"
          type="text"
          class="input mt-2"
          placeholder="#3B82F6"
        />
      </div>
      <label class="flex items-center gap-2">
        <input
          v-model="form.isActive"
          type="checkbox"
          class="text-primary-600"
        />
        <span>Categoría activa</span>
      </label>
    </form>
    <template #footer>
      <div class="flex gap-2 justify-end">
        <AppButton variant="secondary" @click="$emit('close')">Cancelar</AppButton>
        <AppButton variant="primary" @click="handleSubmit">Guardar Categoría</AppButton>
      </div>
    </template>
  </AppModal>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Category } from '@/types'
import AppModal from '@/components/ui/AppModal.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppButton from '@/components/ui/AppButton.vue'

const props = defineProps<{
  isOpen: boolean
  category: Category | null
}>()

const emit = defineEmits<{
  close: []
  save: [categoryData: any]
}>()

const form = ref({
  name: '',
  color: '#3B82F6',
  isActive: true,
})

const errors = ref({
  name: '',
})

const colorOptions = [
  '#3B82F6', '#10B981', '#F59E0B', '#EF4444',
  '#8B5CF6', '#EC4899', '#F97316', '#06B6D4',
  '#84CC16', '#F43F5E', '#6366F1', '#14B8A6',
]

watch(() => props.category, (category) => {
  if (category) {
    form.value = {
      name: category.name,
      color: category.color,
      isActive: category.isActive,
    }
  } else {
    form.value = {
      name: '',
      color: '#3B82F6',
      isActive: true,
    }
  }
  errors.value = { name: '' }
})

const validate = (): boolean => {
  errors.value = { name: '' }

  if (!form.value.name || form.value.name.length < 3) {
    errors.value.name = 'Nombre requerido (mínimo 3 caracteres)'
    return false
  }

  return true
}

const handleSubmit = () => {
  if (!validate()) return

  const categoryData = {
    name: form.value.name,
    color: form.value.color,
    isActive: form.value.isActive,
  }

  emit('save', categoryData)
}
</script>
