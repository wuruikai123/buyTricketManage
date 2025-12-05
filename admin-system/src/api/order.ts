import request from '@/utils/request'

const mockDelay = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms))

const generateMockTicketOrders = (count: number) => {
  const statuses = [0, 1, 2, 3] // 0:待支付, 1:待使用, 2:已使用, 3:已取消
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    orderNo: `TK${Date.now()}${i}`,
    userId: i + 1,
    username: `user${i + 1}`,
    contactName: `联系人${i + 1}`,
    contactPhone: `138${String(i).padStart(8, '0')}`,
    exhibitionId: Math.floor(i / 5) + 1,
    exhibitionName: `展览${Math.floor(i / 5) + 1}`,
    ticketDate: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    ticketCount: Math.floor(Math.random() * 5) + 1,
    totalAmount: (Math.floor(Math.random() * 5) + 1) * 50,
    status: statuses[i % 4],
    createTime: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
  }))
}

const generateMockMallOrders = (count: number) => {
  const statuses = [0, 1, 2, 3, 4] // 0:待支付, 1:待发货, 2:已发货, 3:已完成, 4:已取消
  return Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    orderNo: `ML${Date.now()}${i}`,
    userId: i + 1,
    username: `user${i + 1}`,
    receiverName: `收货人${i + 1}`,
    receiverPhone: `138${String(i).padStart(8, '0')}`,
    receiverAddress: `北京市朝阳区xxx街道${i}号`,
    productId: i + 1,
    productName: `商品${i + 1}`,
    quantity: Math.floor(Math.random() * 3) + 1,
    totalAmount: (Math.floor(Math.random() * 3) + 1) * 100,
    status: statuses[i % 5],
    logisticsCompany: i % 3 === 0 ? '顺丰快递' : '',
    logisticsNo: i % 3 === 0 ? `SF${Date.now()}` : '',
    createTime: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
  }))
}

export const orderApi = {
  // 门票订单
  async getTicketOrderList(params: any) {
    await mockDelay()
    const { page = 1, size = 10, keyword, status } = params
    const allOrders = generateMockTicketOrders(200)
    let filtered = allOrders
    
    if (keyword) {
      filtered = filtered.filter(o => 
        o.orderNo.includes(keyword) ||
        o.contactName.includes(keyword) ||
        o.exhibitionName.includes(keyword)
      )
    }
    
    if (status !== undefined) {
      filtered = filtered.filter(o => o.status === status)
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

  async getTicketOrderDetail(id: number) {
    await mockDelay()
    return generateMockTicketOrders(1)[0]
  },

  async cancelTicketOrder(id: number) {
    await mockDelay()
    return { success: true }
  },

  async verifyTicketOrder(id: number) {
    await mockDelay()
    return { success: true }
  },

  // 商城订单
  async getMallOrderList(params: any) {
    await mockDelay()
    const { page = 1, size = 10, keyword, status } = params
    const allOrders = generateMockMallOrders(150)
    let filtered = allOrders
    
    if (keyword) {
      filtered = filtered.filter(o => 
        o.orderNo.includes(keyword) ||
        o.receiverName.includes(keyword) ||
        o.productName.includes(keyword)
      )
    }
    
    if (status !== undefined) {
      filtered = filtered.filter(o => o.status === status)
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

  async getMallOrderDetail(id: number) {
    await mockDelay()
    return generateMockMallOrders(1)[0]
  },

  async cancelMallOrder(id: number) {
    await mockDelay()
    return { success: true }
  },

  async shipMallOrder(id: number, data: { logisticsCompany: string; logisticsNo: string }) {
    await mockDelay()
    return { success: true }
  },

  async completeMallOrder(id: number) {
    await mockDelay()
    return { success: true }
  }
}

