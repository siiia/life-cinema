<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import MovieCard from '../components/MovieCard.vue'
import DestinyText from '../components/DestinyText.vue'
import ConversionModal from '../components/ConversionModal.vue'
import { useMovieStore } from '../composables/useMovieStore'
import type { Movie } from '../data/types'

const route = useRoute()
const router = useRouter()
const { currentMovie: storeMovie, setMovieById, clearCurrentMovie } = useMovieStore()

const showModal = ref(false)
const currentMovie = ref<Movie | null>(null)

const movieId = computed(() => {
  const id = route.query.movieId
  return id ? parseInt(id as string, 10) : null
})

onMounted(() => {
  initializeMovie()
})

watch(() => route.query.movieId, () => {
  initializeMovie()
})

function initializeMovie() {
  if (movieId.value) {
    const success = setMovieById(movieId.value)
    if (success) {
      currentMovie.value = storeMovie.value
    } else {
      router.replace({ name: 'Home' })
    }
  } else if (storeMovie.value) {
    currentMovie.value = storeMovie.value
  } else {
    router.replace({ name: 'Home' })
  }
}

function openModal() {
  showModal.value = true
}

function closeModal() {
  showModal.value = false
}

function goToQRCode() {
  window.open('https://example.com/qrcode', '_blank')
}

function redraw() {
  clearCurrentMovie()
  router.push({ name: 'Home' })
}
</script>

<template>
  <div class="result-page">
    <template v-if="currentMovie">
      <!-- 页面标题 -->
      <h1 class="page-title">你的人生电影是...</h1>

      <!-- 电影卡片 -->
      <div class="movie-section">
        <MovieCard :movie="currentMovie" />
      </div>

      <!-- 命运解读 -->
      <div class="destiny-section">
        <DestinyText :destiny="currentMovie.destiny" />
      </div>

      <!-- 变现按钮区域 -->
      <div class="action-buttons">
        <button class="btn-primary" @click="openModal">
          🎬 获取这部电影的高清资源
        </button>
        <button class="btn-secondary" @click="goToQRCode">
          🔮 解锁我的未来3年剧本
        </button>
        <button class="btn-ghost" @click="redraw">
          🎲 重新抽取
        </button>
      </div>

      <!-- 底部装饰 -->
      <p class="footer-text">人生如戏，全靠演技</p>
    </template>

    <!-- 加载状态 -->
    <template v-else>
      <div class="loading">
        <span class="loading-icon">🎬</span>
        <p>加载中...</p>
      </div>
    </template>

    <!-- 变现弹窗 -->
    <ConversionModal
      :is-visible="showModal"
      message="去公众号【找片大师】回复【盲盒】获取"
      @close="closeModal"
    />
  </div>
</template>

<style scoped>
.result-page {
  min-height: 100vh;
  background-color: var(--bg-primary);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px 16px;
  padding-top: max(20px, env(safe-area-inset-top));
  padding-bottom: max(20px, env(safe-area-inset-bottom));
}

.page-title {
  color: var(--text-muted);
  font-size: 14px;
  text-align: center;
  margin-bottom: 16px;
  opacity: 0.7;
}

.movie-section {
  margin-bottom: 20px;
}

.destiny-section {
  width: 100%;
  max-width: 360px;
  margin-bottom: 24px;
}

.action-buttons {
  width: 100%;
  max-width: 360px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
}

.action-buttons .btn-primary {
  width: 100%;
  padding: 14px 20px;
  font-size: 14px;
  background-color: var(--text-primary);
  color: var(--bg-primary);
  border: none;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
}

.action-buttons .btn-secondary {
  width: 100%;
  padding: 14px 20px;
  font-size: 14px;
  background-color: var(--text-secondary);
  color: white;
  border: none;
  border-radius: 10px;
  font-weight: bold;
  cursor: pointer;
}

.action-buttons .btn-ghost {
  width: 100%;
  padding: 12px 20px;
  font-size: 12px;
  background: transparent;
  color: #888;
  border: 1px solid #444;
  border-radius: 10px;
  cursor: pointer;
}

.footer-text {
  color: #444;
  font-size: 12px;
  text-align: center;
}

.loading {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
}

.loading-icon {
  font-size: 48px;
  margin-bottom: 16px;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}
</style>
