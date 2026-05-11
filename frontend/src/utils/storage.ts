/**
 * LocalStorage wrapper with type safety and JSON serialization
 */

const STORAGE_PREFIX = 'ssp_'

export const storage = {
  /**
   * Set item in localStorage
   */
  set<T>(key: string, value: T): void {
    try {
      const serializedValue = JSON.stringify(value)
      localStorage.setItem(STORAGE_PREFIX + key, serializedValue)
    } catch (error) {
      console.error('Error saving to localStorage:', error)
    }
  },

  /**
   * Get item from localStorage
   */
  get<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(STORAGE_PREFIX + key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error('Error reading from localStorage:', error)
      return null
    }
  },

  /**
   * Remove item from localStorage
   */
  remove(key: string): void {
    localStorage.removeItem(STORAGE_PREFIX + key)
  },

  /**
   * Clear all items with prefix
   */
  clear(): void {
    const keys = Object.keys(localStorage)
    keys.forEach(key => {
      if (key.startsWith(STORAGE_PREFIX)) {
        localStorage.removeItem(key)
      }
    })
  },

  /**
   * Check if key exists
   */
  has(key: string): boolean {
    return localStorage.getItem(STORAGE_PREFIX + key) !== null
  }
}

// Specific storage keys
export const TOKEN_KEY = 'token'
export const USER_INFO_KEY = 'user_info'
export const REMEMBER_ME_KEY = 'remember_me'
export const REMEMBERED_USERNAME_KEY = 'remembered_username'
export const REMEMBERED_PASSWORD_KEY = 'remembered_password'
