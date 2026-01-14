import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../views/HomePage.vue'),
    meta: { title: '人生电影院' }
  },
  {
    path: '/result',
    name: 'Result',
    component: () => import('../views/ResultPage.vue'),
    meta: { title: '你的人生电影' }
  },
  {
    // Catch-all route for invalid paths - redirect to home
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    redirect: { name: 'Home' }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation guard to handle invalid routes and missing data
router.beforeEach((to, _from, next) => {
  // Update document title
  if (to.meta?.title) {
    document.title = to.meta.title as string
  }

  // If navigating to result page, validate movieId
  if (to.name === 'Result') {
    const movieId = to.query.movieId
    
    // Check if movieId is present and valid
    if (!movieId) {
      // No movieId in query, redirect to home
      next({ name: 'Home' })
      return
    }

    const id = parseInt(movieId as string, 10)
    if (isNaN(id) || id < 1 || id > 20) {
      // Invalid movieId, redirect to home
      next({ name: 'Home' })
      return
    }
  }

  next()
})

export default router
