import request from '@/utils/request'

const mockDelay = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms))

const generateMockInventory = (count: number) => {
  return Array.from({ length: count }, (_, i) => {
    const total = 100 + Math.floor(Math.random() * 900)
    const sold = Math.floor(Math.random() * total)
    const remaining = total - sold
    const percentage = (remaining / total) * 100
    
    let status = '充足'
    if (percentage < 10) status = '售罄'
    else if (percentage < 30) status = '紧张'
    
    return {
      id: i + 1,
      exhibitionId: Math.floor(i / 5) + 1,
      exhibitionName: `展览${Math.floor(i / 5) + 1}`,
      ticketDate: new Date(Date.now() + i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      timeSlot: ['09:00-11:00', '14:00-16:00', '19:00-21:00'][i % 3],
      totalCount: total,
      soldCount: sold,
      remainingCount: remaining,
      status,
      warning: percentage < 30
    }
  })
}

export const ticketApi = {
  async getInventoryList(params: any) {
    await mockDelay()
    const { page = 1, size = 10, exhibitionId, ticketDate } = params
    const allInventory = generateMockInventory(100)
    let filtered = allInventory
    
    if (exhibitionId) {
      filtered = filtered.filter(i => i.exhibitionId === exhibitionId)
    }
    
    if (ticketDate) {
      filtered = filtered.filter(i => i.ticketDate === ticketDate)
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

  async createInventory(data: any) {
    await mockDelay()
    return { success: true }
  },

  async updateInventory(data: any) {
    await mockDelay()
    return { success: true }
  },

  async getWarningList() {
    await mockDelay()
    const allInventory = generateMockInventory(100)
    return allInventory.filter(i => i.warning)
  }
}

