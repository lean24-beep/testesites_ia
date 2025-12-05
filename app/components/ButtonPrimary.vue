<template>
  <button 
    class="bg-primary-500 hover:bg-primary-600 text-elegant-black font-semibold px-8 py-4 rounded-lg shadow-gold transition-all transform hover:scale-105"
    @click="handleClick"
  >
    <slot />
  </button>
</template>

<script setup>
const emit = defineEmits(['click'])

const handleClick = () => {
  emit('click')
}
</script>
