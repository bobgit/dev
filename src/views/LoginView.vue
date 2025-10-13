<!-- src/views/LoginView.vue -->
<template>
  <div class="login-container">
    <h2>用户登录</h2>
    <el-form :model="form" label-width="80px">
      <el-form-item label="用户名">
        <el-input v-model="form.username" />
      </el-form-item>
      <el-form-item label="密码">
        <el-input v-model="form.password" type="password" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleLogin">登录</el-button>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
// import { useUserStore } from '@/store/user'
import { useUserStore } from '../store/user'
//  注意：@/store/user 中的 @ 是 src 的别名，Vite 默认支持。
const router = useRouter()
const userStore = useUserStore()

const form = ref({
  username: '',
  password: ''
})

const handleLogin = async () => {
  try {
    await userStore.login(form.value.username, form.value.password)
    console.log('等待一个 Promise 完成，await 调用之后的结果')
    ElMessage.success('登录成功！')
    router.push('/') // 跳转首页
  } catch (err) {
    console.log('err错误信息如下：'+JSON.stringify(err))
    ElMessage.error('登录失败：' + err.message)
  }
}
</script>

<style scoped>
.login-container {
  max-width: 400px;
  margin: 100px auto;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
}
</style>