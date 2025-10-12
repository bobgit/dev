import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'
import store from './store'
import 'element-plus/dist/index.css' // 全局引入 Element Plus 样式（自动导入后仍需引入 CSS）

createApp(App).use(store).use(router).mount('#app')
