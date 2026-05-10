<template>
  <MainLayout>
    <div class="home-view fade-in">
      <el-row :gutter="20">
        <el-col :span="24">
          <el-card class="welcome-card mb-lg">
            <div class="welcome-content">
              <div class="text-content">
                <h2 class="greeting">下午好, {{ userStore.nickname }}!</h2>
                <p class="description">项目基础建设已就绪，您可以开始编写具体业务组件了。</p>
                <div class="action-buttons mt-md">
                  <el-button type="primary" @click="$router.push('/dashboard')">查看数据</el-button>
                  <el-button plain @click="openDocs">阅读文档</el-button>
                </div>
              </div>
              <div class="welcome-image">
                <el-icon :size="120" color="var(--color-primary-light)"><Promotion /></el-icon>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :xs="24" :sm="12" :md="8" :lg="6" v-for="stat in stats" :key="stat.title">
          <el-card shadow="hover" class="stat-card mb-lg">
            <div class="stat-content">
              <div class="stat-info">
                <p class="stat-title">{{ stat.title }}</p>
                <h3 class="stat-value">{{ stat.value }}</h3>
              </div>
              <div class="stat-icon" :style="{ backgroundColor: stat.bgColor }">
                <el-icon :color="stat.iconColor"><component :is="stat.icon" /></el-icon>
              </div>
            </div>
            <div class="stat-footer mt-md">
              <span class="trend" :class="stat.trendType">
                <el-icon><CaretTop v-if="stat.trendType === 'up'" /><CaretBottom v-else /></el-icon>
                {{ stat.trend }}
              </span>
              <span class="period">较昨日</span>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="16" :xs="24">
          <el-card class="mb-lg">
            <template #header>
              <div class="flex-between">
                <span>最近动态</span>
                <el-button link type="primary" @click="viewMore">查看更多</el-button>
              </div>
            </template>
            <el-timeline>
              <el-timeline-item
                v-for="(activity, index) in activities"
                :key="index"
                :type="activity.type"
                :color="activity.color"
                :timestamp="activity.timestamp"
              >
                {{ activity.content }}
              </el-timeline-item>
            </el-timeline>
          </el-card>
        </el-col>
        <el-col :span="8" :xs="24">
          <el-card class="mb-lg">
            <template #header>
              <span>快速开始</span>
            </template>
            <div class="quick-links">
              <div
                v-for="link in quickLinks"
                :key="link.name"
                class="link-item p-sm rounded-md mb-sm"
                @click="handleQuickLink(link.name)"
              >
                <div class="flex-center icon-bg" :style="{ backgroundColor: link.color }">
                  <el-icon color="#fff"><component :is="link.icon" /></el-icon>
                </div>
                <span class="link-name">{{ link.name }}</span>
                <el-icon class="arrow"><ArrowRight /></el-icon>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>
  </MainLayout>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import MainLayout from '@/layouts/MainLayout.vue'
import { useUserStore } from '@/stores/user'
import { ElMessage } from 'element-plus'

const userStore = useUserStore()

const stats = ref([
  {
    title: '总访问量',
    value: '25,690',
    icon: 'View',
    iconColor: '#409eff',
    bgColor: '#ecf5ff',
    trend: '12%',
    trendType: 'up'
  },
  {
    title: '新增用户',
    value: '1,280',
    icon: 'User',
    iconColor: '#67c23a',
    bgColor: '#f0f9eb',
    trend: '5%',
    trendType: 'up'
  },
  {
    title: '活跃率',
    value: '89.2%',
    icon: 'TrendCharts',
    iconColor: '#e6a23c',
    bgColor: '#fdf6ec',
    trend: '2%',
    trendType: 'down'
  },
  {
    title: '告警数',
    value: '12',
    icon: 'Warning',
    iconColor: '#f56c6c',
    bgColor: '#fef0f0',
    trend: '0%',
    trendType: 'none'
  }
])

const activities = ref([
  { content: '系统自动备份完成', timestamp: '2024-03-20 10:30', type: 'success' },
  { content: '管理员修改了系统配置', timestamp: '2024-03-20 09:15', type: 'primary' },
  { content: '新用户注册: test_user', timestamp: '2024-03-19 18:00', type: 'info' },
  { content: '服务器磁盘空间不足 80%', timestamp: '2024-03-19 14:20', color: '#f56c6c' }
])

const quickLinks = ref([
  { name: '用户管理', icon: 'UserFilled', color: '#409eff' },
  { name: '权限设置', icon: 'Key', color: '#67c23a' },
  { name: '系统日志', icon: 'Document', color: '#e6a23c' },
  { name: '数据库监控', icon: 'Monitor', color: '#f56c6c' }
])

const openDocs = () => {
  ElMessage.info('文档正在准备中...')
}

const viewMore = () => {
  ElMessage.info('更多动态功能开发中...')
}

const handleQuickLink = (name: string) => {
  ElMessage.info(`${name}模块正在开发中...`)
}
</script>

<style scoped>
.welcome-card {
  background: linear-gradient(to right, #ffffff, var(--color-bg-page));
  border: none;
}

.welcome-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.greeting {
  font-size: 24px;
  margin-bottom: 8px;
  color: var(--color-text-primary);
}

.description {
  color: var(--color-text-secondary);
  font-size: 16px;
}

.stat-card {
  border: none;
}

.stat-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stat-title {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: 4px;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  margin: 0;
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.stat-footer {
  font-size: 12px;
}

.trend {
  margin-right: 8px;
  display: inline-flex;
  align-items: center;
  gap: 2px;
}

.trend.up {
  color: var(--el-color-success);
}
.trend.down {
  color: var(--el-color-danger);
}

.period {
  color: var(--color-text-secondary);
}

.quick-links .link-item {
  display: flex;
  align-items: center;
  cursor: pointer;
  transition: all var(--transition-base);
}

.quick-links .link-item:hover {
  background-color: var(--color-bg-page);
  transform: translateX(5px);
}

.icon-bg {
  width: 32px;
  height: 32px;
  border-radius: var(--radius-sm);
  margin-right: 12px;
}

.link-name {
  flex: 1;
}

.arrow {
  font-size: 14px;
  color: var(--color-text-placeholder);
}

@media (max-width: 768px) {
  .welcome-image {
    display: none;
  }
}
</style>
