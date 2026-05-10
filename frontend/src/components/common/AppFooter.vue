<template>
  <footer class="app-footer">
    <div class="footer-content">
      <p class="copyright">&copy; {{ currentYear }} {{ appTitle }}. All rights reserved.</p>
      <div class="footer-links">
        <el-link :underline="false" @click="handleHelp">帮助中心</el-link>
        <span class="divider">|</span>
        <el-link :underline="false" @click="handlePrivacy">隐私政策</el-link>
        <span class="divider">|</span>
        <el-link :underline="false" @click="handleService">服务协议</el-link>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ElMessage } from 'element-plus'

const currentYear = new Date().getFullYear()
const appTitle = computed(() => import.meta.env.VITE_APP_TITLE)

const handleHelp = () => {
  ElMessage.info('帮助中心内容整理中...')
}

const handlePrivacy = () => {
  ElMessage.info('隐私政策条款拟定中...')
}

const handleService = () => {
  ElMessage.info('服务协议条款拟定中...')
}
</script>

<style scoped>
.app-footer {
  padding: var(--spacing-md) var(--spacing-lg);
  background-color: transparent;
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  border-top: 1px solid var(--color-border-extra-light);
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer-links {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.divider {
  color: var(--color-border-base);
  font-size: 10px;
}

@media (max-width: 768px) {
  .footer-content {
    flex-direction: column;
    gap: var(--spacing-sm);
    text-align: center;
  }
}
</style>
