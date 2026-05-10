/**
 * Storage wrapper with type safety and JSON serialization
 * Supports both localStorage (persistent) and sessionStorage (session-only)
 */

const STORAGE_PREFIX = 'ssp_'

const createStorage = (storageType: 'localStorage' | 'sessionStorage') => {
  const storageImpl = storageType === 'localStorage' ? localStorage : sessionStorage

  return {
    /**
     * Set item in storage
     */
    set<T>(key: string, value: T): void {
      try {
        const serializedValue = JSON.stringify(value)
        storageImpl.setItem(STORAGE_PREFIX + key, serializedValue)
      } catch (error) {
        console.error('Error saving to storage:', error)
      }
    },

    /**
     * Get item from storage
     */
    get<T>(key: string): T | null {
      try {
        const item = storageImpl.getItem(STORAGE_PREFIX + key)
        return item ? JSON.parse(item) : null
      } catch (error) {
        console.error('Error reading from storage:', error)
        return null
      }
    },

    /**
     * Remove item from storage
     */
    remove(key: string): void {
      storageImpl.removeItem(STORAGE_PREFIX + key)
    },

    /**
     * Clear all items with prefix
     */
    clear(): void {
      const keys = Object.keys(storageImpl)
      keys.forEach(key => {
        if (key.startsWith(STORAGE_PREFIX)) {
          storageImpl.removeItem(key)
        }
      })
    },

    /**
     * Check if key exists
     */
    has(key: string): boolean {
      return storageImpl.getItem(STORAGE_PREFIX + key) !== null
    }
  }
}

export const storage = createStorage('localStorage')
export const sessionStore = createStorage('sessionStorage')

// Specific storage keys
export const TOKEN_KEY = 'token'
export const USER_INFO_KEY = 'user_info'
export const REMEMBER_ME_KEY = 'remember_me'
export const REMEMBERED_USERNAME_KEY = 'remembered_username'
