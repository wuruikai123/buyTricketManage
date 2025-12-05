import request from '@/utils/request'

const mockDelay = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms))

const generateMockProducts = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    name: `商品${i + 1}`,
    description: `这是商品${i + 1}的详细描述...`,
    price: 50 + i * 10,
    stock: Math.floor(Math.random() * 500),
    soldCount: Math.floor(Math.random() * 200),
    coverImage: 'https://via.placeholder.com/300x300',
    status: i % 3 === 0 ? 0 : 1,
    createTime: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString()
  }))
}

export const productApi = {
  async getList(params: any) {
    await mockDelay()
    const { page = 1, size = 10, keyword, status } = params
    const allProducts = generateMockProducts(80)
    let filtered = allProducts
    
    if (keyword) {
      filtered = filtered.filter(p => p.name.includes(keyword))
    }
    
    if (status !== undefined) {
      filtered = filtered.filter(p => p.status === status)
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
      name: `商品${id}`,
      description: `这是商品${id}的详细描述...`,
      price: 100,
      stock: 500,
      coverImage: 'https://via.placeholder.com/300x300',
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

