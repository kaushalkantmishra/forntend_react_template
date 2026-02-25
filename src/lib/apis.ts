export const authApi = {
  login: '/api/auth/login',
  getUser: '/api/auth/user-details',
  byModule: '/api/menu/by-module',
  getAllUsers: '/api/user-managment/v1/crud/get/user-list-by-ulb-id-v1',
  changePassword: '/api/auth/change-password',
  getCaptcha: '/api/auth/captcha',
} as const

export const bugTrackingApi = {
  getUlbs: '/api/v2/get-all-ulb',
  createBug: '/api/bug-tracking',
  updateBug: '/api/bug-tracking/update',
  getAllBugs: '/api/bug-tracking/get-all',
  getBugById: '/api/bug-tracking',
  getModules: '/api/user-managment/v2/crud/module/list?ulbId=',
  getBugDiscussion: '/api/bug-tracking/discussion',
  updateStatus: '/api/bug-tracking',
  getActivityRecord: '/api/bug-tracking/activity',
  getDashboardData: '/api/bug-tracking/dashboard',
  deleteBug: '/api/bug-tracking',
  addComment: '/api/bug-tracking',
  getBugComments: '/api/bug-tracking',
} as const

export const packageApi = {
  packages: '/api/packages',
  getVendorPackage: '/api/packages/vendor-package',
} as const

export const vendorApi = {
  create: '/api/vendors',
  update: '/api/vendors', // + :id
  getAll: '/api/vendors',
  getById: '/api/vendors', // + :id
  delete: '/api/vendors', // + :id
  recent: '/api/vendors/recent',
  distribution: '/api/vendors/package-distribution',
  stats: '/api/vendors/stats',
  vendorStats: '/api/vendors/vendor-stats',
  weeklyActivity: '/api/vendors/weekly-activity',
  activities: '/api/vendors/activities',
} as const

export const schedulerApi = {
  schedule: '/api/scheduler/schedule',
  list: '/api/scheduler/list',
  delete: (id: string | number) => `/api/scheduler/${id}`,
} as const

export const customerApi = {
  create: '/api/customers',
  update: '/api/customers', // + :id
  getAll: '/api/customers',
  getById: '/api/customers', // + :id
  delete: '/api/customers', // + :id
  stats: '/api/customers/stats/growth',
} as const

export const paymentApi = {
  createOrder: '/api/payments/create-order',
  verifyPayment: '/api/payments/verify-payment',
  cancelOrder: '/api/payments/cancel-order',
  failOrder: '/api/payments/fail-order',
  getAllTransactions: '/api/transactions/all',
  getStats: '/api/transactions/stats',
  getVendorTransactions: '/api/transactions/vendor/all',
  getVendorStats: '/api/transactions/vendor/stats',
} as const

export const whatsappApi = {
  send: '/api/whatsapp/send',
} as const

export const templateApi = {
  create: '/api/templates',
  update: '/api/templates', // + :id
  getAll: '/api/templates',
  getById: '/api/templates', // + :id
  delete: '/api/templates', // + :id
} as const

export const messageApi = {
  history: '/api/messages/history',
  stats: '/api/messages/stats',
} as const
