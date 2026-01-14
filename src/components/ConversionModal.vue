<script setup lang="ts">
defineProps<{
  isVisible: boolean
  message: string
}>()

const emit = defineEmits<{
  close: []
}>()

function handleClose() {
  emit('close')
}

function handleOverlayClick(event: MouseEvent) {
  if (event.target === event.currentTarget) {
    handleClose()
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="isVisible"
        class="modal-overlay fixed inset-0 z-50 flex items-center justify-center p-4"
        @click="handleOverlayClick"
      >
        <div class="modal-content relative w-full max-w-sm bg-gray-900 rounded-xl p-6 border border-gray-700">
          <!-- 关闭按钮 -->
          <button
            class="absolute top-3 right-3 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            @click="handleClose"
          >
            ✕
          </button>

          <!-- 图标 -->
          <div class="text-center mb-4">
            <span class="text-5xl">🎬</span>
          </div>

          <!-- 标题 -->
          <h3 class="text-lg font-bold text-neon-green text-center mb-4">
            获取高清资源
          </h3>

          <!-- 引导文案 -->
          <p class="text-gray-300 text-center leading-relaxed mb-6">
            {{ message }}
          </p>

          <!-- 公众号名称高亮 -->
          <div class="bg-black/50 rounded-lg p-4 text-center border border-neon-green/30">
            <p class="text-sm text-gray-400 mb-1">公众号</p>
            <p class="text-xl font-bold text-neon-green">找片大师</p>
            <p class="text-sm text-gray-400 mt-2">回复关键词</p>
            <p class="text-lg font-bold text-yellow-400">盲盒</p>
          </div>

          <!-- 确认按钮 -->
          <button
            class="w-full mt-6 btn-primary"
            @click="handleClose"
          >
            我知道了
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-overlay {
  background-color: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(4px);
}

.modal-content {
  box-shadow: 0 0 30px var(--accent-glow), 0 0 60px rgba(57, 255, 20, 0.1);
}

/* Modal transition */
.modal-enter-active,
.modal-leave-active {
  transition: all 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-from .modal-content,
.modal-leave-to .modal-content {
  transform: scale(0.9);
}

.modal-enter-active .modal-content,
.modal-leave-active .modal-content {
  transition: transform 0.3s ease;
}

.border-neon-green\/30 {
  border-color: rgba(57, 255, 20, 0.3);
}
</style>
