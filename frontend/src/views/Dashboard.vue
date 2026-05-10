<template>
  <MainLayout>
    <div class="dashboard-view fade-in">
      <el-row :gutter="20">
        <el-col :span="24">
          <el-card class="mb-lg">
            <template #header>
              <div class="flex-between">
                <span>系统仪表板</span>
                <el-radio-group v-model="timeRange" size="small">
                  <el-radio-button label="today">今天</el-radio-button>
                  <el-radio-button label="week">本周</el-radio-button>
                  <el-radio-button label="month">本月</el-radio-button>
                </el-radio-group>
              </div>
            </template>
            <div class="chart-placeholder flex-center rounded-lg p-xl">
              <el-empty description="ECharts 组件占位符">
                <p class="mt-md text-secondary">在此处集成 ECharts 以展示业务数据趋势。</p>
                <el-button type="primary" class="mt-md" @click="installECharts"
                  >安装 ECharts</el-button
                >
              </el-empty>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <el-row :gutter="20">
        <el-col :span="12" :xs="24">
          <el-card class="mb-lg">
            <template #header>访问来源分析</template>
            <div class="chart-box flex-center">
              <div class="donut-mock"></div>
              <ul class="legend-mock">
                <li v-for="item in sources" :key="item.name">
                  <span class="dot" :style="{ backgroundColor: item.color }"></span>
                  {{ item.name }}: {{ item.value }}%
                </li>
              </ul>
            </div>
          </el-card>
        </el-col>
        <el-col :span="12" :xs="24">
          <el-card class="mb-lg">
            <template #header>任务完成情况</template>
            <div class="p-md">
              <div v-for="task in tasks" :key="task.name" class="task-item mb-md">
                <div class="flex-between mb-xs">
                  <span>{{ task.name }}</span>
                  <span>{{ task.percentage }}%</span>
                </div>
                <el-progress :percentage="task.percentage" :status="task.status" />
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
import { ElMessage } from 'element-plus'

const timeRange = ref('today')

const sources = ref([
  { name: '直接访问', value: 45, color: '#409eff' },
  { name: '搜索引擎', value: 25, color: '#67c23a' },
  { name: '外部链接', value: 20, color: '#e6a23c' },
  { name: '其他', value: 10, color: '#f56c6c' }
])

const tasks = ref([
  { name: '系统漏洞修复', percentage: 100, status: 'success' },
  { name: 'UI 组件库优化', percentage: 75, status: '-' },
  { name: '接口压力测试', percentage: 40, status: 'warning' },
  { name: '项目进度报告', percentage: 90, status: '-' }
])

const installECharts = () => {
  ElMessage.info('ECharts 集成指南正在编写中...')
}
</script>

<style scoped>
.chart-placeholder {
  height: 400px;
  background-color: var(--color-bg-page);
  border: 2px dashed var(--color-border-base);
}

.chart-box {
  height: 300px;
  gap: 40px;
}

.donut-mock {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  border: 30px solid var(--color-primary);
  border-left-color: var(--el-color-success);
  border-bottom-color: var(--el-color-warning);
  transform: rotate(45deg);
}

.legend-mock {
  list-style: none;
  padding: 0;
}

.legend-mock li {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 14px;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}
</style>
