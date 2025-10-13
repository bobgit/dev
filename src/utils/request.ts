// src/utils/request.ts
import axios from 'axios'

const request = axios.create({
  baseURL: 'http://localhost:8899', // 你的后端地址
  timeout: 5000
})

// 请求拦截器（可选）
request.interceptors.request.use(
  (config) => {
    // 比如加 token
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器（可选）
request.interceptors.response.use(
  (response) => {
    return response.data // 直接返回 data，简化调用
  },
  (error) => {
    // 错误提示
    console.error('请求此刻出现失败：', error.message)
    return Promise.reject(error)
  }
)

export default request