import { ref, readonly } from 'vue'
import type { Movie } from '../data/types'
import { movies, getRandomMovie } from '../data'

/**
 * 电影选择状态管理 composable
 * 使用 Vue 的 ref 管理当前选中的电影
 */

// 全局状态 - 在模块级别定义以实现跨组件共享
const currentMovie = ref<Movie | null>(null)
const isAnimating = ref(false)

/**
 * 电影状态管理 composable
 * @returns 电影状态和操作方法
 */
export function useMovieStore() {
  /**
   * 设置当前电影
   * @param movie 要设置的电影对象
   */
  function setCurrentMovie(movie: Movie | null) {
    currentMovie.value = movie
  }

  /**
   * 通过电影ID设置当前电影
   * @param movieId 电影ID
   * @returns 是否成功找到并设置电影
   */
  function setMovieById(movieId: number): boolean {
    const movie = movies.find(m => m.id === movieId)
    if (movie) {
      currentMovie.value = movie
      return true
    }
    return false
  }

  /**
   * 随机选择一部电影并设置为当前电影
   * @returns 随机选中的电影
   */
  function selectRandomMovie(): Movie {
    const movie = getRandomMovie()
    currentMovie.value = movie
    return movie
  }

  /**
   * 清除当前电影选择
   */
  function clearCurrentMovie() {
    currentMovie.value = null
  }

  /**
   * 设置动画播放状态
   * @param playing 是否正在播放动画
   */
  function setAnimating(playing: boolean) {
    isAnimating.value = playing
  }

  return {
    // 状态 - 使用 readonly 防止外部直接修改
    currentMovie: readonly(currentMovie),
    isAnimating: readonly(isAnimating),
    
    // 方法
    setCurrentMovie,
    setMovieById,
    selectRandomMovie,
    clearCurrentMovie,
    setAnimating
  }
}
