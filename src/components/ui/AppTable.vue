<template>
  <div class="card overflow-x-auto">
    <table class="w-full">
      <thead :class="['bg-slate-50', headerClass]">
        <tr>
          <th
            v-for="column in columns"
            :key="column.key"
            :class="['px-4 py-3 text-left text-xs font-medium text-slate-600', column.class]"
          >
            {{ column.label }}
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-200">
        <tr
          v-for="(row, index) in data"
          :key="index"
          :class="['hover:bg-slate-50', rowClass]"
        >
          <td
            v-for="column in columns"
            :key="column.key"
            :class="['px-4 py-3 text-sm', column.class]"
          >
            <slot
              :name="`cell-${column.key}`"
              :row="row"
              :value="row[column.key]"
              :index="index"
            >
              {{ row[column.key] }}
            </slot>
          </td>
        </tr>
        <tr v-if="data.length === 0">
          <td :colspan="columns.length" class="px-4 py-8 text-center text-slate-400">
            <slot name="empty">No hay datos disponibles</slot>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  columns: Array<{ key: string; label: string; class?: string }>
  data: Record<string, any>[]
  headerClass?: string
  rowClass?: string
}>()
</script>
