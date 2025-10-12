<template>
  <div class="view">
    <h2>Home页面的首页</h2>
    <el-button type="primary" @click="$router.push('/about')">去关于页</el-button>
  </div>
</template>

<script setup lang="ts"></script>

<style>.view { padding: 20px; }</style>