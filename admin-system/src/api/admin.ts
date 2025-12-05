import request from '@/utils/request'

// Mock数据模拟
const mockDelay = (ms: number = 500) => new Promise(resolve => setTimeout(resolve, ms))

export const adminApi = {
  // 登录
  async login(data: { username: string; password: string }) {
    await mockDelay()
    // Mock登录 - 实际项目中应该调用真实接口
    if (data.username === 'admin' && data.password === '123456') {
      return {
        token: 'mock_admin_token_' + Date.now(),
        userInfo: {
          id: 1,
          username: 'admin',
          realName: '管理员',
          role: '超级管理员'
        }
      }
    } else {
      throw new Error('用户名或密码错误')
    }
  },

  // 获取用户信息
  async getUserInfo() {
    await mockDelay()
    return {
      id: 1,
      username: 'admin',
      realName: '管理员',
      role: '超级管理员'
    }
  },

  // 退出登录
  async logout() {
    await mockDelay()
    return {}
  }
}

