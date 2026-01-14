/**
 * Data Layer Validation Tests
 * Checkpoint 3: 数据层验证
 */
import { describe, it, expect } from 'vitest'
import { movies, getRandomMovie } from './index'

describe('Data Layer Validation', () => {
  it('should have at least 20 movies (Requirement 3.1)', () => {
    expect(movies.length).toBeGreaterThanOrEqual(20)
  })

  it('all movies should have complete required fields (Requirements 3.2, 3.3)', () => {
    for (const movie of movies) {
      // Check basic movie fields (Requirement 3.2)
      expect(typeof movie.id).toBe('number')
      expect(typeof movie.title).toBe('string')
      expect(movie.title.length).toBeGreaterThan(0)
      expect(typeof movie.titleEn).toBe('string')
      expect(movie.titleEn.length).toBeGreaterThan(0)
      expect(typeof movie.poster).toBe('string')
      expect(movie.poster.length).toBeGreaterThan(0)
      expect(typeof movie.rating).toBe('number')
      expect(movie.rating).toBeGreaterThanOrEqual(0)
      expect(movie.rating).toBeLessThanOrEqual(10)

      // Check destiny fields (Requirement 3.3)
      expect(movie.destiny).toBeDefined()
      expect(typeof movie.destiny.status).toBe('string')
      expect(movie.destiny.status.length).toBeGreaterThan(0)
      expect(typeof movie.destiny.luckyAction).toBe('string')
      expect(movie.destiny.luckyAction.length).toBeGreaterThan(0)
      expect(typeof movie.destiny.depressionIndex).toBe('number')
      expect(movie.destiny.depressionIndex).toBeGreaterThanOrEqual(0)
      expect(movie.destiny.depressionIndex).toBeLessThanOrEqual(100)
    }
  })

  it('getRandomMovie should return a valid movie from the array (Requirement 3.4)', () => {
    const randomMovie = getRandomMovie()
    expect(movies.some(m => m.id === randomMovie.id)).toBe(true)
  })

  it('all movie IDs should be unique', () => {
    const ids = movies.map(m => m.id)
    const uniqueIds = new Set(ids)
    expect(uniqueIds.size).toBe(movies.length)
  })
})
