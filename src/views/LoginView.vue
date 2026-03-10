<template>
  <div class="min-h-screen flex items-center justify-center bg-slate-50 p-4">
    <div class="w-full max-w-md">
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-primary-600 mb-2">🏪 Mi Abarrotes</h1>
        <p class="text-slate-600">Sistema POS</p>
      </div>
      <AppCard padding>
        <form @submit.prevent="handleLogin" class="space-y-4">
          <AppInput
            v-model="form.username"
            label="Usuario"
            placeholder="Ingresa tu usuario"
            required
            :error="errors.username"
          />
          <AppInput
            v-model="form.password"
            label="Contraseña"
            type="password"
            placeholder="Ingresa tu contraseña"
            required
            :error="errors.password"
          />
          <AppSelect
            v-model="form.branchId"
            label="Sucursal"
            :options="branchOptions"
            placeholder="Selecciona una sucursal"
            required
            :error="errors.branchId"
          />
          <div v-if="loginError" class="p-3 bg-danger/10 border border-danger/20 rounded-lg">
            <p class="text-sm text-danger">{{ loginError }}</p>
          </div>
          <AppButton type="submit" variant="primary" class="w-full" :disabled="loading">
            {{ loading ? 'Iniciando sesión...' : 'ENTRAR' }}
          </AppButton>
        </form>
      </AppCard>
      <div class="mt-4 text-center text-sm text-slate-600">
        <p class="font-medium mb-2">Credenciales de prueba:</p>
        <div class="space-y-1 text-xs">
          <p><strong>admin</strong> / admin123 → <span class="text-primary-600">Cualquier sucursal</span></p>
          <p><strong>pedro.s</strong> / pedro123 → <span class="text-primary-600">Sucursal Centro</span></p>
          <p><strong>laura.m</strong> / laura123 → <span class="text-primary-600">Sucursal Norte</span></p>
        </div>
      </div>
      <div class="mt-4 flex justify-center">
        <VersionInfo />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/useAuthStore'
import { useBranchStore } from '@/stores/useBranchStore'
import { useToast } from '@/composables/useToast'
import AppCard from '@/components/ui/AppCard.vue'
import AppInput from '@/components/ui/AppInput.vue'
import AppSelect from '@/components/ui/AppSelect.vue'
import AppButton from '@/components/ui/AppButton.vue'
import VersionInfo from '@/components/VersionInfo.vue'

const router = useRouter()
const authStore = useAuthStore()
const branchStore = useBranchStore()
const toast = useToast()

const form = ref({
  username: '',
  password: '',
  branchId: '',
})

const errors = ref({
  username: '',
  password: '',
  branchId: '',
})

const loginError = ref('')
const loading = ref(false)

const branchOptions = computed(() =>
  branchStore.activeBranches.map(b => ({
    value: b.id,
    label: b.name,
  }))
)

const validate = (): boolean => {
  errors.value = {
    username: '',
    password: '',
    branchId: '',
  }

  if (!form.value.username || form.value.username.length < 3) {
    errors.value.username = 'Usuario requerido (mínimo 3 caracteres)'
    return false
  }

  if (!form.value.password || form.value.password.length < 4) {
    errors.value.password = 'Contraseña requerida (mínimo 4 caracteres)'
    return false
  }

  if (!form.value.branchId) {
    errors.value.branchId = 'Sucursal requerida'
    return false
  }

  return true
}

const handleLogin = () => {
  loginError.value = ''

  if (!validate()) {
    return
  }

  loading.value = true

  const result = authStore.login(
    form.value.username,
    form.value.password,
    form.value.branchId
  )

  loading.value = false

  if (result.success) {
    toast.success('Sesión iniciada correctamente')
    router.push('/pos')
  } else {
    loginError.value = result.error || 'Error al iniciar sesión'
    form.value.password = ''
  }
}
</script>
