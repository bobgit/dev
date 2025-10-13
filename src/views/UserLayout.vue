<!-- src/views/UserLayout.vue -->
<template>
  <div class="user-layout">
    <h2>用户中心</h2>
    <nav>
      <router-link to="/user/profile">个人资料</router-link> |
      <router-link to="/user/settings">设置</router-link>
    </nav>
    <div class="user-content">
      <router-view />
    </div>
  </div>
</template>

<script setup lang="ts"></script>

<style scoped>
.user-layout {
  padding: 20px;
}
.user-content {
  margin-top: 20px;
  padding: 20px;
  border: 1px solid #eee;
  border-radius: 4px;
}
</style>