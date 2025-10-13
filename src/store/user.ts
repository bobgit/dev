// src/store/user.ts
import { defineStore } from 'pinia'

interface User {
  username: string
  role: string
}

export const useUserStore = defineStore('user', {
  state: (): {
    token: string | null
    user: User | null
  } => ({
    token: localStorage.getItem('token'),
    user: null
  }),

  getters: {
    isLoggedIn: (state) => !!state.token
  },

  actions: {
    async login(username: string, password: string) { //标记一个函数是“异步函数”，它会自动返回一个 Promise，而不是直接执行完,里面的程序执行中可以做其他事情，页面没有被“阻塞”，只是这个函数在“等”
      // 调用后端登录接口（稍后 Spring Boot 实现）
      // const res = await fetch('http://localhost:8899/api/auth/login', { //等待一个 Promise 完成，并取出它的结果，但不会阻塞整个程序。只暂停函数，不阻塞浏览器
      const res = await fetch('/api/auth/login', { //等待一个 Promise 完成，并取出它的结果，但不会阻塞整个程序。只暂停函数，不阻塞浏览器
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password })
      })

      const data = await res.json()
      // debugger;
      if(res.ok){
        console.log("等待一个 Promise 完成，目前登录的返回结果DATA："+JSON.stringify(data))
      }else {
        throw new Error(data.msg || '登录失败')
      }
      if (data.code==500){
        console.log("目前登录的返回结果data.msg:"+data.msg)
        throw new Error(data.msg || '登录失败')
      }
      this.token = data.data.token
      this.user = data.data.user
      localStorage.setItem('token', data.data.token) // 持久化
    },

    logout() {
      this.token = null
      this.user = null
      localStorage.removeItem('token')
    }
  }
})