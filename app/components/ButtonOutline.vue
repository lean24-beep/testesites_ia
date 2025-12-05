<template>
  <button 
    class="border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-elegant-black font-semibold px-8 py-4 rounded-lg transition-all"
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
