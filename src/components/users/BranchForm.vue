<template>
  <AppModal
    :is-open="isOpen"
    :title="branch ? 'Editar Sucursal' : 'Nueva Sucursal'"
    size="md"
    @close="$emit('close')"
  >
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <AppInput
        v-model="form.name"
        label="Nombre de la sucursal"
        required
        :error="errors.name"
      />
      <AppInput
        v-model="form.address"
        label="Dirección"
        required
        :error="errors.address"
      />
      <AppInput
        v-model="form.phone"
        label="Teléfono (opcional)"
        :error="errors.phone"
      />
      <label class="flex items-center gap-2">
        <input
          v-model="form.isActive"
          type="checkbox"
          class="text-primary-600"
        />
        <span>Sucursal activa</span>
      </label>
    </form>
    <template #footer>
      <div class="flex gap-2 justify-end">
        <AppButton variant="secondary" @click="$emit('close')">Cancelar</AppButton>
        <AppButton variant="primary" @click="handleSubmit">Guardar Sucursal</AppButton>
      </div>
    </template>
  </AppModal>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Branch } from '@/types'
import AppModal from '@/components/ui/AppModal.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppButton from '@/components/ui/AppButton.vue'

const props = defineProps<{
  isOpen: boolean
  branch: Branch | null
}>()

const emit = defineEmits<{
  close: []
  save: [branchData: any]
}>()

const form = ref({
  name: '',
  address: '',
  phone: '',
  isActive: true,
})

const errors = ref({
  name: '',
  address: '',
  phone: '',
})

watch(() => props.branch, (branch) => {
  if (branch) {
    form.value = {
      name: branch.name,
      address: branch.address,
      phone: branch.phone || '',
      isActive: branch.isActive,
    }
  } else {
    form.value = {
      name: '',
      address: '',
      phone: '',
      isActive: true,
    }
  }
  errors.value = {
    name: '',
    address: '',
    phone: '',
  }
})

const validate = (): boolean => {
  errors.value = {
    name: '',
    address: '',
    phone: '',
  }

  if (!form.value.name || form.value.name.length < 3) {
    errors.value.name = 'Nombre requerido (mínimo 3 caracteres)'
    return false
  }

  if (!form.value.address || form.value.address.length < 5) {
    errors.value.address = 'Dirección requerida (mínimo 5 caracteres)'
    return false
  }

  return true
}

const handleSubmit = () => {
  if (!validate()) return

  const branchData = {
    name: form.value.name,
    address: form.value.address,
    phone: form.value.phone || undefined,
    isActive: form.value.isActive,
  }

  emit('save', branchData)
}
</script>
