import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import PostDetail from '../pages/PostDetail.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/post/:id', name: 'PostDetail', component: PostDetail, props: true }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Basit navigation guard
router.beforeEach((to, from, next) => {
  console.log(`Sayfa değişiyor: ${from.fullPath} → ${to.fullPath}`)
  next()
})

export default router
