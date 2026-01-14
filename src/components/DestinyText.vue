<script setup lang="ts">
import type { DestinyText } from '../data/types'

defineProps<{
  destiny: DestinyText
}>()

function getProgressColor(index: number): string {
  if (index >= 80) return '#dc2626'
  if (index >= 60) return '#f97316'
  if (index >= 40) return '#eab308'
  return '#22c55e'
}
</script>

<template>
  <div class="destiny-container">
    <!-- 当前状态 -->
    <div class="destiny-card">
      <h3 class="card-label">📍 你的当前状态</h3>
      <p class="card-content status-text">{{ destiny.status }}</p>
    </div>

    <!-- 今日幸运行为 -->
    <div class="destiny-card">
      <h3 class="card-label">🍀 今日幸运行为</h3>
      <p class="card-content lucky-text">{{ destiny.luckyAction }}</p>
    </div>

    <!-- 致郁指数 -->
    <div class="destiny-card">
      <h3 class="card-label">💔 致郁指数</h3>
      <div class="progress-wrapper">
        <div class="progress-bar">
          <div 
            class="progress-fill"
            :style="{ 
              width: destiny.depressionIndex + '%',
              backgroundColor: getProgressColor(destiny.depressionIndex)
            }"
          ></div>
        </div>
        <div class="progress-labels">
          <span>0</span>
          <span 
            class="progress-value"
            :style="{ color: getProgressColor(destiny.depressionIndex) }"
          >{{ destiny.depressionIndex }}%</span>
          <span>100</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.destiny-container {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.destiny-card {
  background: rgba(20, 20, 20, 0.8);
  border: 1px solid #333;
  border-radius: 12px;
  padding: 14px 16px;
}

.card-label {
  font-size: 12px;
  color: #666;
  margin-bottom: 8px;
  font-weight: normal;
}

.card-content {
  font-size: 14px;
  line-height: 1.6;
}

.status-text {
  color: var(--text-primary);
}

.lucky-text {
  color: #facc15;
  font-weight: 500;
}

.progress-wrapper {
  margin-top: 4px;
}

.progress-bar {
  height: 10px;
  background: #222;
  border-radius: 5px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: 5px;
  transition: width 1s ease-out;
}

.progress-labels {
  display: flex;
  justify-content: space-between;
  margin-top: 6px;
  font-size: 11px;
  color: #555;
}

.progress-value {
  font-weight: bold;
  font-size: 13px;
}
</style>
