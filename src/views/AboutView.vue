<!-- src/views/AboutView.vue -->
<template>
  <div class="view">
    <h2>关于页</h2>

    <!-- 显示当前用户信息 -->
    <p>当前用户：{{ userStore.user?.username }} ({{ userStore.user?.role }})</p>

    <!-- 请求后端按钮 -->
    <el-button type="success" @click="fetchData">请求后端（带参数）</el-button>
    <p>响应：{{ response }}  <br/>新增如下的退出按钮：</p>

    <!-- 🔴 新增：退出登录按钮 -->
    <el-button type="danger" @click="handleLogout">退出登录</el-button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
// import { useUserStore } from '@/store/user'
import { useUserStore } from '../store/user'
import { ElMessage } from 'element-plus'
import request from '../utils/request'
// import request from './utils/request'

const userStore = useUserStore()
const response = ref('')

// 👇 调用 store 的 logout 方法
const handleLogout = () => {
  userStore.logout() // 清除状态
  ElMessage.success('已退出登录')
  // 可选：跳转到登录页
  // router.push('/login')
}

const fetchData = async () => { 
  try {
    console.log('点击进入请求后端接口测试')
        // 
    // const res = await fetch('http://localhost:8899/api/user/info?name=张三&age=25', {
    // const res = await request.get('http://localhost:8899/api/user/info?name=张三&age=25', {//TypeError: res.json is not a function\n    at fetchData (http://localhost:5173/src/views/AboutView.vue?t=1760352185404:26:34)
    const res = await fetch('/api/user/info?name=张三&age=25', {    
      headers: {
        'X-User-Id': userStore.user?.username || 'unknown',
        'Authorization': `Bearer ${userStore.token}`
      }
    })
    const result = await res.json()
    response.value = result.data.message
    console.log("result:"+JSON.stringify(result) )
  } catch (err) {
    debugger;
    console.log("err:"+err )
    response.value = '请求失败'
  }
}
</script>