import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import type { User, LoginParams } from '@/types/user'
import { authApi } from '@/api/auth'
import {
  storage,
  sessionStore,
  TOKEN_KEY,
  USER_INFO_KEY,
  REMEMBER_ME_KEY,
  REMEMBERED_USERNAME_KEY
} from '@/utils/storage'

const getTokenFromStorage = (): string => {
  return storage.get<string>(TOKEN_KEY) || sessionStore.get<string>(TOKEN_KEY) || ''
}

const getUserInfoFromStorage = (): User | null => {
  return storage.get<User>(USER_INFO_KEY) || sessionStore.get<User>(USER_INFO_KEY) || null
}

export const useUserStore = defineStore('user', () => {
  // State
  const token = ref<string>(getTokenFromStorage())
  const userInfo = ref<User | null>(getUserInfoFromStorage())

  // Getters
  const isLoggedIn = computed(() => !!token.value)
  const username = computed(() => userInfo.value?.username || '')
  const nickname = computed(() => userInfo.value?.nickname || userInfo.value?.username || '')
  const avatar = computed(() => userInfo.value?.avatar || '')
  const roles = computed(() => userInfo.value?.roles || [])

  // Actions
  const setToken = (newToken: string, remember: boolean = true) => {
    token.value = newToken
    const targetStore = remember ? storage : sessionStore
    targetStore.set(TOKEN_KEY, newToken)
  }

  const setUserInfo = (info: User, remember: boolean = true) => {
    userInfo.value = info
    const targetStore = remember ? storage : sessionStore
    targetStore.set(USER_INFO_KEY, info)
  }

  const saveRememberedUsername = (username: string) => {
    storage.set(REMEMBERED_USERNAME_KEY, username)
    storage.set(REMEMBER_ME_KEY, true)
  }

  const clearRememberedUsername = () => {
    storage.remove(REMEMBERED_USERNAME_KEY)
    storage.remove(REMEMBER_ME_KEY)
  }

  const getRememberedUsername = (): string | null => {
    return storage.get<string>(REMEMBERED_USERNAME_KEY)
  }

  const isRememberMeEnabled = (): boolean => {
    return storage.get<boolean>(REMEMBER_ME_KEY) || false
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
        email: 'a****@***********',
        avatar: '',
        roles: ['admin']
      }

      const remember = loginParams.remember ?? false

      if (remember) {
        saveRememberedUsername(loginParams.username)
      } else {
        clearRememberedUsername()
      }

      setToken(mockToken, remember)
      setUserInfo(mockUser, remember)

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
      sessionStore.remove(TOKEN_KEY)
      sessionStore.remove(USER_INFO_KEY)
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
    saveRememberedUsername,
    clearRememberedUsername,
    getRememberedUsername,
    isRememberMeEnabled,
    login,
    logout,
    getUserInfo
  }
})
