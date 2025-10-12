// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'

// 懒加载组件（实际项目可拆分）
const HomeView = () => import('../views/HomeView.vue')
const AboutView = () => import('../views/AboutView.vue')

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'Home', component: HomeView },
    { path: '/about', name: 'About', component: AboutView }
  ]
})

export default router