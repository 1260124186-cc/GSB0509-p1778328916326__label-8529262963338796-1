import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppStore = defineStore('app', () => {
  // State
  const sidebarCollapsed = ref(false)
  const loading = ref(false)

  // Actions
  const toggleSidebar = () => {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  const setSidebarCollapsed = (collapsed: boolean) => {
    sidebarCollapsed.value = collapsed
  }

  const setLoading = (isLoading: boolean) => {
    loading.value = isLoading
  }

  return {
    // State
    sidebarCollapsed,
    loading,
    // Actions
    toggleSidebar,
    setSidebarCollapsed,
    setLoading
  }
})
