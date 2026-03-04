<template>
  <AppLayout title="Usuarios y Sucursales" padding>
    <div class="space-y-4">
      <div class="flex gap-2 border-b border-slate-200">
        <button
          :class="[
            'px-4 py-2 font-medium transition-colors border-b-2',
            activeTab === 'users'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-slate-600 hover:text-slate-800',
          ]"
          @click="activeTab = 'users'"
        >
          USUARIOS
        </button>
        <button
          :class="[
            'px-4 py-2 font-medium transition-colors border-b-2',
            activeTab === 'branches'
              ? 'border-primary-600 text-primary-600'
              : 'border-transparent text-slate-600 hover:text-slate-800',
          ]"
          @click="activeTab = 'branches'"
        >
          SUCURSALES
        </button>
      </div>

      <!-- Tab Usuarios -->
      <div v-if="activeTab === 'users'" class="space-y-4">
        <div class="card p-4">
          <div class="flex justify-between items-center">
            <input
              v-model="userSearchQuery"
              type="text"
              placeholder="🔍 Buscar usuario..."
              class="input flex-1 max-w-md"
            />
            <AppButton variant="primary" @click="showUserForm = true">
              + Nuevo Usuario
            </AppButton>
          </div>
        </div>

        <div class="card overflow-x-auto">
          <table class="w-full">
            <thead class="bg-slate-50">
              <tr>
                <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Usuario</th>
                <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Username</th>
                <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Rol</th>
                <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Sucursal</th>
                <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Estado</th>
                <th class="px-4 py-3 text-left text-xs font-medium text-slate-600">Acciones</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              <tr
                v-for="user in filteredUsers"
                :key="user.id"
                class="hover:bg-slate-50"
              >
                <td class="px-4 py-3 text-sm text-slate-800">{{ user.name }}</td>
                <td class="px-4 py-3 text-sm text-slate-600">{{ user.username }}</td>
                <td class="px-4 py-3 text-sm">
                  <AppBadge :variant="getRoleVariant(user.role)">
                    {{ getRoleLabel(user.role) }}
                  </AppBadge>
                </td>
                <td class="px-4 py-3 text-sm text-slate-600">
                  {{ user.branchId === 'all' ? 'Todas' : branchStore.getBranch(user.branchId)?.name }}
                </td>
                <td class="px-4 py-3 text-sm">
                  <AppBadge :variant="user.isActive ? 'success' : 'danger'">
                    {{ user.isActive ? 'Activo' : 'Inactivo' }}
                  </AppBadge>
                </td>
                <td class="px-4 py-3">
                  <button
                    class="text-primary-600 hover:text-primary-700 text-sm"
                    @click="handleEditUser(user)"
                  >
                    Editar
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Tab Sucursales -->
      <div v-if="activeTab === 'branches'" class="space-y-4">
        <div class="flex justify-end">
          <AppButton variant="primary" @click="showBranchForm = true">
            + Nueva Sucursal
          </AppButton>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div
            v-for="branch in branchStore.branches"
            :key="branch.id"
            class="card p-4"
          >
            <div class="flex items-start justify-between mb-2">
              <h3 class="font-semibold text-slate-800">{{ branch.name }}</h3>
              <AppBadge :variant="branch.isActive ? 'success' : 'danger'">
                {{ branch.isActive ? 'Activa' : 'Inactiva' }}
              </AppBadge>
            </div>
            <p class="text-sm text-slate-600 mb-1">📍 {{ branch.address }}</p>
            <p v-if="branch.phone" class="text-sm text-slate-600">📞 {{ branch.phone }}</p>
            <div class="mt-3 flex gap-2">
              <AppButton variant="secondary" size="sm" @click="handleEditBranch(branch)">
                Editar
              </AppButton>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Usuario -->
    <UserForm
      :is-open="showUserForm"
      :user="editingUser"
      @close="showUserForm = false; editingUser = null"
      @save="handleSaveUser"
    />

    <!-- Modal Sucursal -->
    <BranchForm
      :is-open="showBranchForm"
      :branch="editingBranch"
      @close="showBranchForm = false; editingBranch = null"
      @save="handleSaveBranch"
    />
  </AppLayout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useUserStore } from '@/stores/useUserStore'
import { useBranchStore } from '@/stores/useBranchStore'
import AppLayout from '@/components/layout/AppLayout.vue'
import AppButton from '@/components/ui/AppButton.vue'
import AppBadge from '@/components/ui/AppBadge.vue'
import UserForm from '@/components/users/UserForm.vue'
import BranchForm from '@/components/users/BranchForm.vue'
import type { User, Branch } from '@/types'

const userStore = useUserStore()
const branchStore = useBranchStore()

const activeTab = ref<'users' | 'branches'>('users')
const userSearchQuery = ref('')
const showUserForm = ref(false)
const editingUser = ref<User | null>(null)
const showBranchForm = ref(false)
const editingBranch = ref<Branch | null>(null)

const filteredUsers = computed(() => {
  if (!userSearchQuery.value) return userStore.users
  const query = userSearchQuery.value.toLowerCase()
  return userStore.users.filter(
    u => u.name.toLowerCase().includes(query) || u.username.toLowerCase().includes(query)
  )
})

const getRoleLabel = (role: string): string => {
  const labels: Record<string, string> = {
    admin: '👑 Admin',
    supervisor: '📋 Supervisor',
    cashier: '💼 Cajero',
  }
  return labels[role] || role
}

const getRoleVariant = (role: string): 'success' | 'warning' | 'info' | 'default' => {
  const variants: Record<string, 'success' | 'warning' | 'info' | 'default'> = {
    admin: 'info',
    supervisor: 'warning',
    cashier: 'default',
  }
  return variants[role] || 'default'
}

const handleEditUser = (user: User) => {
  editingUser.value = user
  showUserForm.value = true
}

const handleEditBranch = (branch: Branch) => {
  editingBranch.value = branch
  showBranchForm.value = true
}

const handleSaveUser = (userData: any) => {
  if (editingUser.value) {
    userStore.updateUser(editingUser.value.id, userData)
  } else {
    userStore.createUser(userData)
  }
  showUserForm.value = false
  editingUser.value = null
}

const handleSaveBranch = (branchData: any) => {
  if (editingBranch.value) {
    branchStore.updateBranch(editingBranch.value.id, branchData)
  } else {
    branchStore.createBranch(branchData)
  }
  showBranchForm.value = false
  editingBranch.value = null
}
</script>
