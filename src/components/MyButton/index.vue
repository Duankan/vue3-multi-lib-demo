<template>
  <button class="my-btn" @click="$emit('click')">
    <slot />
  </button>
</template>
<script setup lang="ts">
defineProps<{ type?: 'primary' | 'default' }>()
defineEmits<{ click: [] }>()
</script>
<style scoped>
.my-btn {
  padding: 4px 12px;
  border-radius: 4px;
}
</style>