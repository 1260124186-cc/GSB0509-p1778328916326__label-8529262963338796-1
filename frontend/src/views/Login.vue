<template>
  <LoginLayout>
    <div class="login-container">
      <div class="login-box fade-in">
        <div class="login-header">
          <img src="@/assets/logo.svg" alt="Logo" class="logo" v-if="hasLogo" />
          <h2 class="title">{{ appTitle }}</h2>
          <p class="subtitle">欢迎回来，请登录您的账号</p>
        </div>

        <el-form
          ref="loginFormRef"
          :model="loginForm"
          :rules="formRules"
          label-position="top"
          size="large"
          class="login-form"
          @keyup.enter="handleLogin"
        >
          <el-form-item prop="username" label="用户名">
            <el-input
              v-model="loginForm.username"
              placeholder="请输入用户名"
              :prefix-icon="User"
              clearable
            />
          </el-form-item>

          <el-form-item prop="password" label="密码">
            <el-input
              v-model="loginForm.password"
              type="password"
              placeholder="请输入密码"
              :prefix-icon="Lock"
              show-password
              clearable
            />
          </el-form-item>

          <div class="login-options">
            <el-checkbox v-model="loginForm.remember">记住我</el-checkbox>
            <el-link type="primary" :underline="false" @click="handleForgotPassword">忘记密码？</el-link>
          </div>

          <el-form-item>
            <el-button
              type="primary"
              :loading="loading"
              class="login-button"
              @click="handleLogin"
            >
              登 录
            </el-button>
          </el-form-item>
        </el-form>

        <div class="login-footer">
          <span>还没有账号？</span>
          <el-link type="primary" :underline="false" @click="handleRegister">立即注册</el-link>
        </div>
      </div>
    </div>
  </LoginLayout>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { User, Lock } from '@element-plus/icons-vue'
import { type FormInstance, ElMessage } from 'element-plus'
import LoginLayout from '@/layouts/LoginLayout.vue'
import { useUserStore } from '@/stores/user'
import { formRules } from '@/utils/validate'
import { storage, REMEMBER_ME_KEY } from '@/utils/storage'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const appTitle = computed(() => import.meta.env.VITE_APP_TITLE)
const hasLogo = ref(true) // Set to true if logo exists

const loginFormRef = ref<FormInstance>()
const loading = ref(false)

const loginForm = reactive({
  username: '',
  password: '',
  remember: false
})

onMounted(() => {
  const remembered = storage.get<{ username: string }>(REMEMBER_ME_KEY)
  if (remembered) {
    loginForm.username = remembered.username
    loginForm.remember = true
  }
})

const handleLogin = async () => {
  if (!loginFormRef.value) return

  await loginFormRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      try {
        const success = await userStore.login({
          username: loginForm.username,
          password: loginForm.password,
          remember: loginForm.remember
        })

        if (success) {
          const redirect = route.query.redirect as string
          router.push(redirect || '/')
        }
      } finally {
        loading.value = false
      }
    }
  })
}

const handleForgotPassword = () => {
  ElMessage.info('暂不支持找回密码，请联系管理员重置。')
}

const handleRegister = () => {
  ElMessage.info('注册功能正在开发中，目前仅支持管理员添加用户。')
}
</script>

<style scoped>
.login-container {
  z-index: 1;
  width: 100%;
  max-width: 440px;
  padding: 20px;
}

.login-box {
  background: rgba(255, 255, 255, 0.98); /* Less transparent for cleaner look or 0.85 for glass */
  backdrop-filter: blur(20px);
  padding: 48px 40px;
  border-radius: 12px;
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.5);
  transition: all 0.3s ease;
}

.login-box:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 48px 0 rgba(0, 0, 0, 0.25);
}

.login-header {
  text-align: center;
  margin-bottom: 40px;
}

.logo {
  width: 64px;
  height: 64px;
  margin-bottom: 16px;
  filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));
}

.title {
  font-size: 28px;
  font-weight: 700;
  color: #2c3e50;
  margin-bottom: 8px;
}

.subtitle {
  color: var(--color-text-secondary);
  font-size: var(--font-size-base);
}

.login-form {
  margin-bottom: 24px;
}

.login-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.login-button {
  width: 100%;
  height: 48px;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: 2px;
  border-radius: var(--radius-md);
  margin-top: 10px;
}

.login-footer {
  text-align: center;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

/* Responsive adjustments */
@media (max-width: 480px) {
  .login-box {
    padding: 30px 20px;
  }

  .title {
    font-size: 24px;
  }
}
</style>
