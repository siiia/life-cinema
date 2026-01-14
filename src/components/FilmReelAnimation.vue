<script setup lang="ts">
import { ref, watch, onUnmounted } from 'vue'

const props = withDefaults(defineProps<{
  isPlaying: boolean
  duration?: number
}>(), {
  duration: 2000
})

const emit = defineEmits<{
  complete: []
}>()

const animationRef = ref<number | null>(null)
const currentFrame = ref(0)
const totalFrames = 8

// Film frames for the animation
const filmFrames = [
  '🎬', '🎥', '📽️', '🎞️', '🎬', '🎥', '📽️', '🎞️'
]

watch(() => props.isPlaying, (playing) => {
  if (playing) {
    startAnimation()
  } else {
    stopAnimation()
  }
})

function startAnimation() {
  const frameInterval = props.duration / totalFrames
  let frameCount = 0
  
  const animate = () => {
    currentFrame.value = frameCount % totalFrames
    frameCount++
    
    if (frameCount >= totalFrames * 2) {
      stopAnimation()
      emit('complete')
      return
    }
    
    animationRef.value = window.setTimeout(animate, frameInterval)
  }
  
  animate()
}

function stopAnimation() {
  if (animationRef.value) {
    clearTimeout(animationRef.value)
    animationRef.value = null
  }
}

onUnmounted(() => {
  stopAnimation()
})
</script>

<template>
  <div v-if="isPlaying" class="film-reel-container">
    <div class="film-reel">
      <!-- Film strip -->
      <div class="film-strip">
        <div class="film-holes left">
          <div v-for="i in 6" :key="'left-' + i" class="hole"></div>
        </div>
        <div class="film-frames">
          <div 
            v-for="(frame, index) in filmFrames" 
            :key="index"
            class="frame"
            :class="{ active: index === currentFrame }"
          >
            <span class="frame-icon">{{ frame }}</span>
          </div>
        </div>
        <div class="film-holes right">
          <div v-for="i in 6" :key="'right-' + i" class="hole"></div>
        </div>
      </div>
      
      <!-- Loading text -->
      <div class="loading-text">
        <span class="text-neon-green">命运胶卷转动中</span>
        <span class="dots">...</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.film-reel-container {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.95);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.film-reel {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
}

.film-strip {
  display: flex;
  background-color: #1a1a1a;
  border-radius: 4px;
  padding: 0.5rem;
  animation: filmScroll 2s ease-in-out;
}

@keyframes filmScroll {
  0% {
    transform: translateY(-100px);
    opacity: 0;
  }
  20% {
    opacity: 1;
  }
  80% {
    opacity: 1;
  }
  100% {
    transform: translateY(0);
    opacity: 1;
  }
}

.film-holes {
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  padding: 0.25rem;
}

.hole {
  width: 8px;
  height: 8px;
  background-color: var(--bg-primary);
  border-radius: 2px;
  margin: 4px 0;
}

.film-frames {
  display: flex;
  gap: 4px;
  padding: 0.5rem;
}

.frame {
  width: 50px;
  height: 60px;
  background-color: #333;
  border: 2px solid #444;
  border-radius: 2px;
  display: flex;
  justify-content: center;
  align-items: center;
  transition: all 0.2s ease;
  opacity: 0.5;
}

.frame.active {
  opacity: 1;
  border-color: var(--text-primary);
  box-shadow: 0 0 10px var(--accent-glow);
  transform: scale(1.1);
}

.frame-icon {
  font-size: 1.5rem;
}

.loading-text {
  font-size: 1.25rem;
  letter-spacing: 0.1em;
}

.dots {
  animation: blink 1s infinite;
}

@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}
</style>
