import { defineStore } from 'pinia'
import { ref } from 'vue'
import { storage } from '@/utils/storage'
import { adminApi } from '@/api/admin'

interface UserInfo {
  id: number
  username: string
  realName: string
  role: string
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string>(storage.get('admin_token') || '')
  const userInfo = ref<UserInfo | null>(storage.get('admin_userInfo') || null)

  const login = async (username: string, password: string) => {
    try {
      const data = await adminApi.login({ username, password })
      token.value = data.token
      userInfo.value = data.userInfo
      storage.set('admin_token', data.token)
      storage.set('admin_userInfo', data.userInfo)
      return data
    } catch (error) {
      throw error
    }
  }

  const logout = () => {
    token.value = ''
    userInfo.value = null
    storage.remove('admin_token')
    storage.remove('admin_userInfo')
  }

  const getUserInfo = async () => {
    if (!token.value) return
    try {
      const data = await adminApi.getUserInfo()
      userInfo.value = data
      storage.set('admin_userInfo', data)
      return data
    } catch (error) {
      throw error
    }
  }

  return {
    token,
    userInfo,
    login,
    logout,
    getUserInfo
  }
})

