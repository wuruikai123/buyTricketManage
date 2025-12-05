import request from '@/utils/request'

const mockDelay = (ms: number = 300) => new Promise(resolve => setTimeout(resolve, ms))

export const statisticsApi = {
  async getDashboardData() {
    await mockDelay()
    return {
      todayUsers: 120,
      todayOrders: 85,
      todaySales: 12500,
      todayVisits: 560,
      userGrowth: Array.from({ length: 7 }, (_, i) => ({
        date: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        value: 50 + Math.floor(Math.random() * 100)
      })),
      orderTrend: Array.from({ length: 7 }, (_, i) => ({
        date: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        ticket: 30 + Math.floor(Math.random() * 50),
        mall: 20 + Math.floor(Math.random() * 30)
      })),
      salesTrend: Array.from({ length: 7 }, (_, i) => ({
        date: new Date(Date.now() - (6 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        value: 5000 + Math.floor(Math.random() * 10000)
      })),
      orderTypeRatio: [
        { name: '门票订单', value: 65 },
        { name: '商城订单', value: 35 }
      ],
      orderStatusRatio: [
        { name: '待支付', value: 20 },
        { name: '待使用', value: 30 },
        { name: '已使用', value: 40 },
        { name: '已取消', value: 10 }
      ]
    }
  },

  async getSalesReport(params: any) {
    await mockDelay()
    return {
      summary: {
        totalSales: 500000,
        ticketSales: 320000,
        mallSales: 180000,
        totalOrders: 5000
      },
      dailyData: Array.from({ length: 30 }, (_, i) => ({
        date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        sales: 10000 + Math.floor(Math.random() * 20000),
        orders: 100 + Math.floor(Math.random() * 200)
      }))
    }
  },

  async getUserAnalysis(params: any) {
    await mockDelay()
    return {
      totalUsers: 10000,
      activeUsers: 5000,
      newUsers: 120,
      userGrowth: Array.from({ length: 30 }, (_, i) => ({
        date: new Date(Date.now() - (29 - i) * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        value: 50 + Math.floor(Math.random() * 200)
      })),
      consumptionRank: Array.from({ length: 10 }, (_, i) => ({
        rank: i + 1,
        username: `user${i + 1}`,
        amount: 5000 - i * 300
      }))
    }
  }
}

