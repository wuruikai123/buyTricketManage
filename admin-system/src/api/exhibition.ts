import request from '@/utils/request'

const mockDelay = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms))

const generateMockExhibitions = (count: number) => {
  const statuses = [0, 1, 2] // 0:待开始, 1:进行中, 2:已结束
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `展览${i + 1}`,
    shortDesc: `这是展览${i + 1}的简短描述`,
    description: `这是展览${i + 1}的详细介绍内容...`,
    startDate: '2024-03-01',
    endDate: '2024-03-31',
    price: 50 + i * 10,
    coverImage: 'https://via.placeholder.com/300x200',
    detailImages: ['https://via.placeholder.com/600x400'],
    tags: ['美团', '抖音'],
    status: statuses[i % 3],
    totalTickets: 1000,
    soldTickets: Math.floor(Math.random() * 800),
    salesAmount: Math.floor(Math.random() * 50000),
    createTime: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString()
  }))
}

export const exhibitionApi = {
  async getList(params: any) {
    await mockDelay()
    const { page = 1, size = 10, keyword, status } = params
    const allExhibitions = generateMockExhibitions(50)
    let filtered = allExhibitions
    
    if (keyword) {
      filtered = filtered.filter(e => e.name.includes(keyword))
    }
    
    if (status !== undefined) {
      filtered = filtered.filter(e => e.status === status)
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
      name: `展览${id}`,
      shortDesc: `这是展览${id}的简短描述`,
      description: `这是展览${id}的详细介绍内容...`,
      startDate: '2024-03-01',
      endDate: '2024-03-31',
      price: 50,
      coverImage: 'https://via.placeholder.com/300x200',
      detailImages: ['https://via.placeholder.com/600x400'],
      tags: ['美团', '抖音'],
      status: 1
    }
  },

  async create(data: any) {
    await mockDelay()
    return { id: Date.now(), ...data }
  },

  async update(data: any) {
    await mockDelay()
    return { success: true }
  },

  async delete(id: number) {
    await mockDelay()
    return { success: true }
  },

  async updateStatus(id: number, status: number) {
    await mockDelay()
    return { success: true }
  }
}

