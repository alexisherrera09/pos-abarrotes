<!--
  Copyright (c) 2026 Ing. Alexis Salvador Herrera Garcia, DTM
  Licensed under MIT License
-->
<template>
  <router-view />
  <AppToast />
  <AppConfirmDialog />
</template>

<script setup lang="ts">
/**
 * @fileoverview Componente raíz de la aplicación POS Abarrotes
 * @copyright Copyright (c) 2026 Ing. Alexis Salvador Herrera Garcia, DTM
 * @license MIT
 */
import AppToast from '@/components/ui/AppToast.vue'
import AppConfirmDialog from '@/components/ui/AppConfirmDialog.vue'
</script>
