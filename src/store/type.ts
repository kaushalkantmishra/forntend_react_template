// auth and user types start here
export type IUser = {
  status: boolean
  authenticated: boolean
  message: string
  'meta-data': {
    apiId: string
    version: string
    responsetime: number
    epoch: string
    action: string
    deviceId: string
  }
  data: {
    _id: number
    userName: string
    email: string
    name: string
    phoneNumber: string | null
    role: string
    suspended: boolean
    lastVisitedTime: string
    createdAt: string
  }
}

export type ILoginResponse = {
  status: boolean
  authenticated: boolean
  message: string
  'meta-data': {
    apiId: string
    version: string
    responsetime: number
    epoch: string
    action: string
    deviceId: string
  }
  data: {
    token: string
    user: {
      id: number
      name: string
      email: string
      role: 'SUPER_ADMIN' | 'VENDOR'
    }
  }
}


export type MenuResponse = {
  status: boolean
  message: string
  'meta-data': {
    apiId: string
    version: string
    responsetime: string
    epoch: string
    action: string
    deviceId: string
  }
  data: {
    permission: {
      id: number
      parentId: number
      path: string | null
      icon: string
      name: string
      order: number | null
      children: {
        id: number
        parentId: number
        path: string | null
        icon: string
        name: string
        order: number | null
        children: any[] // or same structure if deeply recursive
      }[]
    }[]
    userDetails: {
      userName: string
      ulb: string
      mobileNo: string
      email: string
      imageUrl: string
      roles: string[]
    }
  }
}

export type AuthStore = {
  isAuthenticated: boolean
  isInitialized: boolean
  user: IUser['data'] | null
  userRole: 'SUPER_ADMIN' | 'VENDOR' | null
  setIsAuthenticated: (value: boolean) => void
  setIsInitialized: (value: boolean) => void
  setUserRole: (role: 'SUPER_ADMIN' | 'VENDOR') => void
  login: (
    response: ILoginResponse
  ) => Promise<ILoginResponse['data'] | undefined>
  logout: () => void
  initialize: () => Promise<void>
  setMenuItems?: (response: MenuResponse['data']) => void
  menuItems?: MenuResponse['data'] | null
}
// auth and user types end here

// title store type start here
export type TitleStore = {
  getTitle: string
  setTitle: (value: string) => void
}
// title store type end here
