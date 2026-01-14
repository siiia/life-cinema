<script setup lang="ts">
import { ref } from 'vue'
import type { Movie } from '../data/types'

defineProps<{
  movie: Movie
}>()

const imageError = ref(false)

function handleImageError() {
  imageError.value = true
}
</script>

<template>
  <div class="movie-card">
    <!-- 电影海报 -->
    <div class="poster-container">
      <img
        v-if="!imageError"
        :src="movie.poster"
        :alt="movie.title"
        class="poster-image"
        @error="handleImageError"
      />
      <div v-else class="poster-fallback">
        <span class="fallback-icon">🎬</span>
        <span class="fallback-text">海报加载失败</span>
      </div>
    </div>

    <!-- 电影信息 -->
    <h2 class="movie-title">{{ movie.title }}</h2>
    <p class="movie-title-en">{{ movie.titleEn }}</p>
    
    <!-- 豆瓣评分 -->
    <div class="rating">
      <span class="rating-star">★</span>
      <span class="rating-score">{{ movie.rating.toFixed(1) }}</span>
      <span class="rating-label">豆瓣评分</span>
    </div>
  </div>
</template>

<style scoped>
.movie-card {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.poster-container {
  width: 160px;
  height: 240px;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 0 20px var(--accent-glow), 0 0 40px rgba(57, 255, 20, 0.2);
  margin-bottom: 12px;
}

.poster-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.poster-fallback {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: #111;
  color: #555;
}

.fallback-icon {
  font-size: 40px;
  margin-bottom: 8px;
}

.fallback-text {
  font-size: 12px;
}

.movie-title {
  font-size: 18px;
  font-weight: bold;
  color: var(--text-primary);
  text-align: center;
  margin-bottom: 4px;
}

.movie-title-en {
  font-size: 12px;
  color: #666;
  text-align: center;
  margin-bottom: 8px;
}

.rating {
  display: flex;
  align-items: center;
  gap: 4px;
}

.rating-star {
  color: #facc15;
  font-size: 14px;
}

.rating-score {
  color: #facc15;
  font-size: 16px;
  font-weight: bold;
}

.rating-label {
  color: #666;
  font-size: 12px;
  margin-left: 4px;
}
</style>
