<template>
  <AppModal
    :is-open="isOpen"
    :title="customer ? 'Editar Cliente' : 'Nuevo Cliente'"
    size="md"
    @close="$emit('close')"
  >
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <AppInput
        v-model="form.name"
        label="Nombre completo"
        required
        :error="errors.name"
      />
      <div class="grid grid-cols-2 gap-4">
        <AppInput
          v-model="form.phone"
          label="Teléfono"
          required
          :error="errors.phone"
        />
        <AppInput
          v-model="form.email"
          label="Email (opcional)"
          type="email"
          :error="errors.email"
        />
      </div>
      <AppInput
        v-model="form.address"
        label="Dirección (opcional)"
      />
      <div class="border-t border-slate-200 pt-4">
        <h4 class="font-medium text-slate-800 mb-4">CONFIGURACIÓN DE CRÉDITO</h4>
        <label class="flex items-center gap-2 mb-4">
          <input
            v-model="form.hasCredit"
            type="checkbox"
            class="text-primary-600"
          />
          <span>Habilitar crédito (fiado)</span>
        </label>
        <AppInput
          v-if="form.hasCredit"
          v-model.number="form.creditLimit"
          label="Límite de crédito"
          type="number"
          step="0.01"
          :min="0"
          :error="errors.creditLimit"
        />
      </div>
    </form>
    <template #footer>
      <div class="flex gap-2 justify-end">
        <AppButton variant="secondary" @click="$emit('close')">Cancelar</AppButton>
        <AppButton variant="primary" @click="handleSubmit">Guardar Cliente</AppButton>
      </div>
    </template>
  </AppModal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import type { Customer } from '@/types'
import AppModal from '@/components/ui/AppModal.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppButton from '@/components/ui/AppButton.vue'

const props = defineProps<{
  isOpen: boolean
  customer: Customer | null
}>()

const emit = defineEmits<{
  close: []
  save: [customerData: any]
}>()

const form = ref({
  name: '',
  phone: '',
  email: '',
  address: '',
  hasCredit: false,
  creditLimit: 500,
})

const errors = ref({
  name: '',
  phone: '',
  email: '',
  creditLimit: '',
})

watch(() => props.customer, (customer) => {
  if (customer) {
    form.value = {
      name: customer.name,
      phone: customer.phone,
      email: customer.email || '',
      address: customer.address || '',
      hasCredit: customer.creditLimit > 0,
      creditLimit: customer.creditLimit,
    }
  } else {
    form.value = {
      name: '',
      phone: '',
      email: '',
      address: '',
      hasCredit: false,
      creditLimit: 500,
    }
  }
  errors.value = {
    name: '',
    phone: '',
    email: '',
    creditLimit: '',
  }
})

const validate = (): boolean => {
  errors.value = {
    name: '',
    phone: '',
    email: '',
    creditLimit: '',
  }

  if (!form.value.name || form.value.name.length < 3) {
    errors.value.name = 'Nombre requerido (mínimo 3 caracteres)'
    return false
  }

  if (!form.value.phone) {
    errors.value.phone = 'Teléfono requerido'
    return false
  }

  if (form.value.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errors.value.email = 'Email inválido'
    return false
  }

  if (form.value.hasCredit && form.value.creditLimit < 0) {
    errors.value.creditLimit = 'Límite de crédito no puede ser negativo'
    return false
  }

  return true
}

const handleSubmit = () => {
  if (!validate()) return

  const customerData = {
    name: form.value.name,
    phone: form.value.phone,
    email: form.value.email || undefined,
    address: form.value.address || undefined,
    creditLimit: form.value.hasCredit ? form.value.creditLimit : 0,
    balance: props.customer?.balance || 0,
    points: props.customer?.points || 0,
    isActive: true,
  }

  emit('save', customerData)
}
</script>
