import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import type { User, LoginParams } from '@/types/user'
import { authApi } from '@/api/auth'
import { storage, TOKEN_KEY, USER_INFO_KEY, REMEMBER_ME_KEY, REMEMBERED_USERNAME_KEY, REMEMBERED_PASSWORD_KEY } from '@/utils/storage'

export const useUserStore = defineStore('user', () => {
  // State
  const token = ref<string>(storage.get<string>(TOKEN_KEY) || '')
  const userInfo = ref<User | null>(storage.get<User>(USER_INFO_KEY) || null)

  // Getters
  const isLoggedIn = computed(() => !!token.value)
  const username = computed(() => userInfo.value?.username || '')
  const nickname = computed(() => userInfo.value?.nickname || userInfo.value?.username || '')
  const avatar = computed(() => userInfo.value?.avatar || '')
  const roles = computed(() => userInfo.value?.roles || [])

  // Actions
  const setToken = (newToken: string) => {
    token.value = newToken
    storage.set(TOKEN_KEY, newToken)
  }

  const setUserInfo = (info: User) => {
    userInfo.value = info
    storage.set(USER_INFO_KEY, info)
  }

  const saveRememberedCredentials = (username: string, password: string) => {
    storage.set(REMEMBER_ME_KEY, true)
    storage.set(REMEMBERED_USERNAME_KEY, username)
    storage.set(REMEMBERED_PASSWORD_KEY, password)
  }

  const clearRememberedCredentials = () => {
    storage.remove(REMEMBER_ME_KEY)
    storage.remove(REMEMBERED_USERNAME_KEY)
    storage.remove(REMEMBERED_PASSWORD_KEY)
  }

  const getRememberedCredentials = () => {
    const remember = storage.get<boolean>(REMEMBER_ME_KEY)
    const username = storage.get<string>(REMEMBERED_USERNAME_KEY) || ''
    const password = storage.get<string>(REMEMBERED_PASSWORD_KEY) || ''
    return { remember: !!remember, username, password }
  }

  const login = async (loginParams: LoginParams) => {
    try {
      // Mock login for demo - replace with actual API call
      // const response = await authApi.login(loginParams)

      // Mock response
      const mockToken = 'mock-token-' + Date.now()
      const mockUser: User = {
        id: 1,
        username: loginParams.username,
        nickname: '管理员',
        email: 'admin@example.com',
        avatar: '',
        roles: ['admin']
      }

      setToken(mockToken)
      setUserInfo(mockUser)

      if (loginParams.remember) {
        saveRememberedCredentials(loginParams.username, loginParams.password)
      } else {
        clearRememberedCredentials()
      }

      ElMessage.success('登录成功')
      return true
    } catch (error) {
      ElMessage.error('登录失败')
      return false
    }
  }

  const logout = async () => {
    try {
      // await authApi.logout()
      token.value = ''
      userInfo.value = null
      storage.remove(TOKEN_KEY)
      storage.remove(USER_INFO_KEY)
      ElMessage.success('退出成功')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  const getUserInfo = async () => {
    try {
      // const info = await authApi.getUserInfo()
      // setUserInfo(info)
    } catch (error) {
      console.error('Get user info error:', error)
    }
  }

  return {
    // State
    token,
    userInfo,
    // Getters
    isLoggedIn,
    username,
    nickname,
    avatar,
    roles,
    // Actions
    setToken,
    setUserInfo,
    login,
    logout,
    getUserInfo,
    getRememberedCredentials,
    clearRememberedCredentials
  }
})
