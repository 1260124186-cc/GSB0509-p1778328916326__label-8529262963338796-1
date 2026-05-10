<script setup lang="ts">
import MainLayout from '@/layouts/MainLayout.vue';

</script>

<template>
  <MainLayout>
  <div class="not-found flex-center flex-column">
    <el-result
      icon="warning"
      title="页面待开发"
      sub-title="抱歉，您访问的页面待开发。"
    >
      <template #extra>
        <el-button type="primary" @click="$router.push('/')">返回首页</el-button>
      </template>
    </el-result>
  </div>
  </MainLayout>
</template>

<style scoped>
.not-found {
  height: 100vh;
  background-color: var(--color-bg-page);
}
</style>
