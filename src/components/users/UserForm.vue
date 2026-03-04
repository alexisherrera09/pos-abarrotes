<template>
  <AppModal
    :is-open="isOpen"
    :title="user ? 'Editar Usuario' : 'Nuevo Usuario'"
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
      <AppInput
        v-model="form.username"
        label="Username"
        required
        :error="errors.username"
      />
      <AppInput
        v-model="form.email"
        label="Email"
        type="email"
        required
        :error="errors.email"
      />
      <AppInput
        v-model="form.password"
        label="Contraseña"
        type="password"
        :required="!user"
        :error="errors.password"
      />
      <AppSelect
        v-model="form.role"
        label="Rol"
        :options="roleOptions"
        required
        :error="errors.role"
      />
      <AppSelect
        v-model="form.branchId"
        label="Sucursal"
        :options="branchOptions"
        required
        :error="errors.branchId"
      />
      <label class="flex items-center gap-2">
        <input
          v-model="form.isActive"
          type="checkbox"
          class="text-primary-600"
        />
        <span>Usuario activo</span>
      </label>
    </form>
    <template #footer>
      <div class="flex gap-2 justify-end">
        <AppButton variant="secondary" @click="$emit('close')">Cancelar</AppButton>
        <AppButton variant="primary" @click="handleSubmit">Guardar Usuario</AppButton>
      </div>
    </template>
  </AppModal>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useBranchStore } from '@/stores/useBranchStore'
import type { User, UserRole } from '@/types'
import AppModal from '@/components/ui/AppModal.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import AppButton from '@/components/ui/AppButton.vue'

const props = defineProps<{
  isOpen: boolean
  user: User | null
}>()

const emit = defineEmits<{
  close: []
  save: [userData: any]
}>()

const branchStore = useBranchStore()

const form = ref({
  name: '',
  username: '',
  email: '',
  password: '',
  role: 'cashier' as UserRole,
  branchId: '',
  isActive: true,
})

const errors = ref({
  name: '',
  username: '',
  email: '',
  password: '',
  role: '',
  branchId: '',
})

const roleOptions = [
  { value: 'admin', label: 'Administrador' },
  { value: 'supervisor', label: 'Supervisor' },
  { value: 'cashier', label: 'Cajero' },
]

const branchOptions = computed(() => [
  { value: 'all', label: 'Todas las sucursales' },
  ...branchStore.activeBranches.map(b => ({ value: b.id, label: b.name })),
])

watch(() => props.user, (user) => {
  if (user) {
    form.value = {
      name: user.name,
      username: user.username,
      email: user.email,
      password: '',
      role: user.role,
      branchId: user.branchId === 'all' ? 'all' : user.branchId,
      isActive: user.isActive,
    }
  } else {
    form.value = {
      name: '',
      username: '',
      email: '',
      password: '',
      role: 'cashier',
      branchId: '',
      isActive: true,
    }
  }
  errors.value = {
    name: '',
    username: '',
    email: '',
    password: '',
    role: '',
    branchId: '',
  }
})

const validate = (): boolean => {
  errors.value = {
    name: '',
    username: '',
    email: '',
    password: '',
    role: '',
    branchId: '',
  }

  if (!form.value.name || form.value.name.length < 3) {
    errors.value.name = 'Nombre requerido (mínimo 3 caracteres)'
    return false
  }

  if (!form.value.username || form.value.username.length < 3) {
    errors.value.username = 'Username requerido (mínimo 3 caracteres)'
    return false
  }

  if (!form.value.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errors.value.email = 'Email inválido'
    return false
  }

  if (!props.user && (!form.value.password || form.value.password.length < 4)) {
    errors.value.password = 'Contraseña requerida (mínimo 4 caracteres)'
    return false
  }

  if (!form.value.branchId) {
    errors.value.branchId = 'Sucursal requerida'
    return false
  }

  return true
}

const handleSubmit = () => {
  if (!validate()) return

  const userData = {
    name: form.value.name,
    username: form.value.username,
    email: form.value.email,
    password: form.value.password || props.user?.password,
    role: form.value.role,
    branchId: form.value.branchId,
    isActive: form.value.isActive,
  }

  emit('save', userData)
}
</script>
