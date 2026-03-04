<template>
  <AppModal
    :is-open="confirmState.isOpen"
    :title="confirmState.options?.title || 'Confirmar'"
    size="sm"
    @close="handleCancel"
  >
    <p class="text-slate-700">{{ confirmState.options?.message }}</p>
    <template #footer>
      <div class="flex gap-2 justify-end">
        <AppButton variant="secondary" @click="handleCancel">
          {{ confirmState.options?.cancelText || 'Cancelar' }}
        </AppButton>
        <AppButton
          :variant="confirmState.options?.type === 'danger' ? 'danger' : 'primary'"
          @click="handleConfirm"
        >
          {{ confirmState.options?.confirmText || 'Confirmar' }}
        </AppButton>
      </div>
    </template>
  </AppModal>
</template>

<script setup lang="ts">
import AppModal from './AppModal.vue'
import AppButton from './AppButton.vue'
import { useConfirm } from '@/composables/useConfirm'

const { confirmState, handleConfirm, handleCancel } = useConfirm()
</script>
