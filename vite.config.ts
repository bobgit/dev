import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import AutoImport from 'unplugin-auto-import/vite'
import Components from 'unplugin-vue-components/vite'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'

import { resolve } from 'path'


//  这样你就可以直接使用 ElButton、ElMessage 等组件，无需手动 import！
// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(),
    AutoImport({ resolvers: [ElementPlusResolver()] }),
    Components({ resolvers: [ElementPlusResolver({ importStyle: 'sass' })] })
  ],

// 👇 开发服务器配置
  server: {
    port: 5173,           // 可选：指定前端端口
    open: true,           // 启动时自动打开浏览器
    proxy: {
      // 🎯 配置代理规则
      '/api': {
        target: 'http://localhost:8899', // 后端服务地址
        changeOrigin: true,              // 支持跨域（关键！）
        secure: false,                   // 如果是 http，设为 false
        // rewrite: (path) => path.replace(/^\/api/, '/api') // 可选：重写路径
      }
    }
  },

  // 可选：配置路径别名
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  }



})
