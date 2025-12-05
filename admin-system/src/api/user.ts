import request from '@/utils/request'

const mockDelay = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms))

// 生成Mock用户数据
const generateMockUsers = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    username: `user${i + 1}`,
    nickname: `用户${i + 1}`,
    phone: `138${String(i).padStart(8, '0')}`,
    email: `user${i + 1}@example.com`,
    status: i % 3 === 0 ? 0 : 1,
    balance: Math.floor(Math.random() * 1000),
    ticketOrderCount: Math.floor(Math.random() * 10),
    mallOrderCount: Math.floor(Math.random() * 5),
    totalAmount: Math.floor(Math.random() * 5000),
    registerTime: new Date(Date.now() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString()
  }))
}

export const userApi = {
  async getList(params: any) {
    await mockDelay()
    const { page = 1, size = 10, keyword, status } = params
    const allUsers = generateMockUsers(100)
    let filtered = allUsers
    
    if (keyword) {
      filtered = filtered.filter(u => 
        u.username.includes(keyword) || 
        u.phone.includes(keyword) ||
        u.nickname.includes(keyword)
      )
    }
    
    if (status !== undefined) {
      filtered = filtered.filter(u => u.status === status)
    }
    
    const start = (page - 1) * size
    const end = start + size
    
    return {
      total: filtered.length,
      current: page,
      size,
      records: filtered.slice(start, end)
    }
  },

  async getDetail(id: number) {
    await mockDelay()
    return {
      id,
      username: `user${id}`,
      nickname: `用户${id}`,
      phone: `138${String(id).padStart(8, '0')}`,
      email: `user${id}@example.com`,
      status: 1,
      balance: 500,
      ticketOrderCount: 5,
      mallOrderCount: 2,
      totalAmount: 1200,
      registerTime: '2024-01-01 10:00:00'
    }
  },

  async updateStatus(id: number, status: number) {
    await mockDelay()
    return { success: true }
  },

  async updateBalance(id: number, amount: number) {
    await mockDelay()
    return { success: true }
  },

  async getStatistics(id: number) {
    await mockDelay()
    return {
      ticketOrderCount: 5,
      mallOrderCount: 2,
      totalAmount: 1200
    }
  }
}

