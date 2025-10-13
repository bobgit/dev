<script setup lang="ts">
// import { useUserStore } from '@/store/user'
import { useUserStore } from './store/user'
import { ElMessage } from 'element-plus'
import HelloWorld from './components/HelloWorld.vue'

import {ref} from 'vue'
import request from './utils/request'
const message = ref('')
const fetchData = async()=>{
  try {
    const result = await request.get('/api/user/hello')
    console.log('data='+ JSON.stringify(result))
    message.value = result.msg+'    ' + result.data;
  } catch (error) {
    message.value = '请求失败'
  }
}



const userStore = useUserStore()

const handleLogout = () => {
  userStore.logout()
  ElMessage.success('已退出')
}

</script>

<template>
  <div class="app1">
<!-- 导航栏（可选） -->
    <nav>
      <RouterLink to="/">首页0</RouterLink> <br/>
      <router-link to="/">首页</router-link><br/>
      <router-link to="/about">关于页</router-link>
      <router-link to="/user/profile">个人中心</router-link>

 <!-- 🔴 如果已登录，显示退出按钮 -->
      <el-button 
        v-if="userStore.isLoggedIn" 
        size="small" 
        type="danger" 
        @click="handleLogout"
        style="margin-left: 20px"
      >
        退出
      </el-button>

    </nav>
<!-- 路由出口：匹配的组件会在这里渲染 -->      
      <router-view />
  </div>
  <hr />
  <hr />
  <div class="app">
    <el-button type="primary" @click="fetchData">请点击请求后端</el-button>
    <p>后端返回的结果为:{{ message }}</p>

  </div>
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="/vite.svg" class="logo" alt="Vite logo" />
    </a>
    <a href="https://vuejs.org/" target="_blank">
      <img src="./assets/vue.svg" class="logo vue" alt="Vue logo" />
    </a>
  </div>
  <HelloWorld msg="Vite + Vue" />
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}



.app {
  padding: 20px;
  text-align: center;
}


.app1 {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  padding: 20px;
}
nav {
  margin-bottom: 20px;
  font-size: 18px;
}

nav a {
  text-decoration: none;
  color: #007bff;
}

nav a:hover {
  text-decoration: underline;
}
</style>
