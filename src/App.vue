<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

// Track current route for transition direction
const route = useRoute()
const transitionName = ref('page-fade')

// Determine transition based on navigation direction
watch(() => route.name, (to, from) => {
  if (to === 'Result' && from === 'Home') {
    // Going to result page - slide up
    transitionName.value = 'page-slide-up'
  } else if (to === 'Home' && from === 'Result') {
    // Going back to home - slide down
    transitionName.value = 'page-slide-down'
  } else {
    // Default fade transition
    transitionName.value = 'page-fade'
  }
})
</script>

<template>
  <div class="app-container">
    <router-view v-slot="{ Component }">
      <transition :name="transitionName" mode="out-in">
        <component :is="Component" />
      </transition>
    </router-view>
  </div>
</template>

<style scoped>
.app-container {
  width: 100%;
  min-height: 100vh;
  background-color: var(--bg-primary);
  overflow-x: hidden;
}

/* Page Fade Transition */
.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.4s ease;
}

.page-fade-enter-from,
.page-fade-leave-to {
  opacity: 0;
}

/* Page Slide Up Transition (Home -> Result) */
.page-slide-up-enter-active {
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.page-slide-up-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.page-slide-up-enter-from {
  opacity: 0;
  transform: translateY(30px);
}

.page-slide-up-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

/* Page Slide Down Transition (Result -> Home) */
.page-slide-down-enter-active {
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.page-slide-down-leave-active {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.page-slide-down-enter-from {
  opacity: 0;
  transform: translateY(-30px);
}

.page-slide-down-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>
