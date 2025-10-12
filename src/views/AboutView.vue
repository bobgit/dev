<template>
  <div class="view">
    <h2>关于页</h2>
    <el-button type="success" @click="fetchData">请求后端（带参数）</el-button>
    <p>响应：{{ response }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import request from '../utils/request'

const response = ref('')

const fetchData = async () => {
  try {
    const userId = 'user123'
    const token = 'fake-jwt-token-abc'

    const res = await request.get('/api/user/info', {
      params: { name: '张三', age: 25 }, // Query 参数
      headers: {
        'X-User-Id': userId,
        'Authorization': `Bearer ${token}`
      }
    })

    response.value = res.message
  } catch (err) {
    response.value = '请求失败'
  }
}
</script>

<style>.view { padding: 20px; }</style>