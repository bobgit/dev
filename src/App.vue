<script setup lang="ts">
import HelloWorld from './components/HelloWorld.vue'

import {ref} from 'vue'
import request from './utils/request'
const message = ref('')
const fetchData = async()=>{
  try {
    const data = await request.get('/auth/api/hello')
    console.log('data='+data)
    message.value = data.message
  } catch (error) {
    message.value = '请求失败'
  }
}

</script>

<template>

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

</style>
