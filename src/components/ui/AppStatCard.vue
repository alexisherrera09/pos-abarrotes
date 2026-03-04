<template>
  <div class="card p-4">
    <div class="flex items-center justify-between">
      <div>
        <p class="text-sm text-slate-600">{{ label }}</p>
        <p class="text-2xl font-bold text-slate-800 mt-1">{{ value }}</p>
        <p
          v-if="change !== undefined"
          :class="[
            'text-sm mt-1',
            change >= 0 ? 'text-success' : 'text-danger',
          ]"
        >
          {{ change >= 0 ? '↑' : '↓' }} {{ Math.abs(change) }}%
        </p>
      </div>
      <div
        v-if="icon"
        :class="[
          'w-12 h-12 rounded-lg flex items-center justify-center',
          iconBgColor || 'bg-primary-600/10',
        ]"
      >
        <component :is="icon" :class="[iconColor || 'text-primary-600', 'w-6 h-6']" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Component } from 'vue'

defineProps<{
  label: string
  value: string | number
  change?: number
  icon?: Component
  iconBgColor?: string
  iconColor?: string
}>()
</script>
