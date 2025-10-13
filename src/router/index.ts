// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '../store/user'

const routes = [
  { path: '/', name: 'Home', component: () => import('../views/HomeView.vue') },
  { path: '/about', name: 'About', component: () => import('../views/AboutView.vue') },
  { path: '/login', name: 'Login', component: () => import('../views/LoginView.vue') },

  // 嵌套路由示例
  {
    path: '/user',component: () => import('../views/UserLayout.vue'),
    children: [
      { path: 'profile', name: 'Profile', component: () => import('../views/user/ProfileView.vue') },
      { path: 'settings', name: 'Settings', component: () => import('../views/user/SettingsView.vue') }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 👇 全局前置守卫
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()

  // 如果访问的是登录页，且已登录 → 跳转首页
  if (to.name === 'Login' && userStore.isLoggedIn) {
    return next('/')
  }

  // 如果不是登录页，且未登录 → 跳转登录
  if (to.name !== 'Login' && !userStore.isLoggedIn) {
    return next('/login')
  }

  // 其他情况放行
  next()
})

export default router