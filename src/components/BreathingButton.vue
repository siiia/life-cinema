<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  text: string
}>()

const emit = defineEmits<{
  click: []
}>()

const isPressed = ref(false)

function handleClick() {
  emit('click')
}

function onTouchStart() {
  isPressed.value = true
}

function onTouchEnd() {
  isPressed.value = false
}
</script>

<template>
  <button
    class="breathing-button btn-primary text-lg px-8 py-4 rounded-lg font-bold cursor-pointer border-none outline-none touch-button"
    @click="handleClick"
    @touchstart.passive="onTouchStart"
    @touchend.passive="onTouchEnd"
  >
    {{ text }}
  </button>
</template>

<style scoped>
.breathing-button {
  background-color: var(--text-primary);
  color: var(--bg-primary);
  text-shadow: none;
  position: relative;
  overflow: hidden;
}

.breathing-button::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(57, 255, 20, 0.2) 0%, transparent 70%);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.breathing-button:hover::before {
  opacity: 1;
}

/* Mobile touch optimizations */
.touch-button {
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
  -webkit-user-select: none;
  user-select: none;
  /* Minimum touch target size */
  min-height: 48px;
  min-width: 200px;
}

.touch-button:active {
  transform: scale(0.97);
  transition: transform 0.1s ease;
}

/* Ensure animation doesn't interfere with touch feedback */
@media (hover: none) and (pointer: coarse) {
  .breathing-button:hover::before {
    opacity: 0;
  }
  
  .breathing-button:active::before {
    opacity: 1;
  }
}
</style>
