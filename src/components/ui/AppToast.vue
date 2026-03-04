<template>
  <Teleport to="body">
    <TransitionGroup
      name="toast"
      tag="div"
      class="fixed top-4 right-4 z-50 space-y-2"
    >
      <div
        v-for="toast in toasts"
        :key="toast.id"
        :class="[
          'min-w-[300px] max-w-md p-4 rounded-lg shadow-lg flex items-start gap-3',
          toast.type === 'success' ? 'bg-success text-white' : '',
          toast.type === 'error' ? 'bg-danger text-white' : '',
          toast.type === 'warning' ? 'bg-warning text-white' : '',
          toast.type === 'info' ? 'bg-primary-600 text-white' : '',
        ]"
      >
        <div class="flex-1">{{ toast.message }}</div>
        <button
          class="text-white/80 hover:text-white transition-colors"
          @click="remove(toast.id)"
        >
          <X class="w-4 h-4" />
        </button>
      </div>
    </TransitionGroup>
  </Teleport>
</template>

<script setup lang="ts">
import { X } from 'lucide-vue-next'
import { useToast } from '@/composables/useToast'

const { toasts, remove } = useToast()
</script>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(100%);
}
</style>
