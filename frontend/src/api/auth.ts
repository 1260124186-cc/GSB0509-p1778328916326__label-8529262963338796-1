import { http } from './request'
import type { LoginParams, LoginResponse } from '@/types/user'

/**
 * Auth API
 */
export const authApi = {
  /**
   * Login
   */
  login(data: LoginParams): Promise<LoginResponse> {
    return http.post('/auth/login', data)
  },

  /**
   * Logout
   */
  logout(): Promise<void> {
    return http.post('/auth/logout')
  },

  /**
   * Get user info
   */
  getUserInfo(): Promise<any> {
    return http.get('/auth/user/info')
  },

  /**
   * Refresh token
   */
  refreshToken(): Promise<{ token: string }> {
    return http.post('/auth/refresh')
  }
}
