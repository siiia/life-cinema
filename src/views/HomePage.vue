<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import BreathingButton from '../components/BreathingButton.vue'
import FilmReelAnimation from '../components/FilmReelAnimation.vue'
import { useMovieStore } from '../composables/useMovieStore'

const router = useRouter()
const { isAnimating, selectRandomMovie, setAnimating } = useMovieStore()

const animating = computed(() => isAnimating.value)

function startDrawing() {
  setAnimating(true)
}

function onAnimationComplete() {
  const movie = selectRandomMovie()
  setAnimating(false)
  router.push({ 
    name: 'Result', 
    query: { movieId: movie.id.toString() }
  })
}
</script>

<template>
  <div class="home-page">
    <!-- 背景装饰 -->
    <div class="decorations">
      <div class="projector-icon">📽️</div>
      <div class="floating-reel reel-1">🎞️</div>
      <div class="floating-reel reel-2">🎬</div>
      <div class="floating-reel reel-3">🎥</div>
    </div>

    <!-- 主内容 -->
    <div class="content">
      <h1 class="title">测测你的人生剧本是哪部电影？</h1>
      <p class="subtitle">命运的胶卷已经准备好了</p>
      
      <!-- 塔罗牌装饰 -->
      <div class="tarot-card">
        <span class="card-symbol">🎴</span>
        <span class="card-text">命运</span>
      </div>
      
      <!-- 呼吸按钮 -->
      <BreathingButton 
        text="抽取我的命运胶卷" 
        @click="startDrawing"
      />
      
      <p class="hint">点击按钮，揭晓你的人生电影</p>
    </div>

    <!-- 胶卷动画 -->
    <FilmReelAnimation 
      :is-playing="animating"
      :duration="2000"
      @complete="onAnimationComplete"
    />
  </div>
</template>

<style scoped>
.home-page {
  min-height: 100vh;
  background-color: var(--bg-primary);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px 20px;
  position: relative;
  overflow: hidden;
}

/* 装饰元素 */
.decorations {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  overflow: hidden;
}

.projector-icon {
  position: absolute;
  top: 10%;
  right: 10%;
  font-size: 64px;
  opacity: 0.15;
  filter: drop-shadow(0 0 10px var(--accent-glow));
}

.floating-reel {
  position: absolute;
  font-size: 32px;
  opacity: 0.1;
  animation: float 6s ease-in-out infinite;
}

.reel-1 {
  top: 20%;
  left: 5%;
  animation-delay: 0s;
}

.reel-2 {
  top: 60%;
  right: 8%;
  animation-delay: 2s;
}

.reel-3 {
  bottom: 15%;
  left: 15%;
  animation-delay: 4s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(10deg);
  }
}

/* 主内容 */
.content {
  position: relative;
  z-index: 10;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.title {
  font-size: 24px;
  font-weight: bold;
  color: var(--text-primary);
  text-shadow: 0 0 10px var(--accent-glow), 0 0 20px var(--accent-glow);
  line-height: 1.5;
  margin-bottom: 12px;
  animation: fadeSlideUp 0.6s ease-out 0.1s both;
}

.subtitle {
  font-size: 14px;
  color: var(--text-muted);
  opacity: 0.6;
  margin-bottom: 40px;
  animation: fadeSlideUp 0.6s ease-out 0.2s both;
}

/* 塔罗牌 */
.tarot-card {
  width: 120px;
  height: 180px;
  background: linear-gradient(145deg, #1a1a1a, #0a0a0a);
  border: 2px solid var(--text-primary);
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-bottom: 40px;
  box-shadow: 0 0 20px var(--accent-glow), inset 0 0 30px rgba(57, 255, 20, 0.05);
  animation: scaleIn 0.7s ease-out 0.3s both, cardGlow 3s ease-in-out infinite;
}

.card-symbol {
  font-size: 48px;
}

.card-text {
  color: var(--text-primary);
  font-size: 16px;
  letter-spacing: 0.3em;
}

@keyframes cardGlow {
  0%, 100% {
    box-shadow: 0 0 20px var(--accent-glow), inset 0 0 30px rgba(57, 255, 20, 0.05);
  }
  50% {
    box-shadow: 0 0 40px var(--accent-glow), 0 0 60px rgba(57, 255, 20, 0.2), inset 0 0 30px rgba(57, 255, 20, 0.1);
  }
}

.hint {
  font-size: 12px;
  color: var(--text-muted);
  opacity: 0.4;
  margin-top: 32px;
  animation: fadeSlideUp 0.6s ease-out 0.7s both;
}

/* 入场动画 */
@keyframes fadeSlideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
