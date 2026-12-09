<script setup lang="ts">
defineProps<{ paths: string[], size?: number }>()
</script>

<template>
  <svg
    class="crystal-icon" :width="size ?? 22" :height="size ?? 22" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"
    aria-hidden="true" focusable="false"
  >
    <path v-for="d in paths" :key="d" :d="d" />
  </svg>
</template>

<style scoped>
.crystal-icon { display: block; flex: none; }
</style>
