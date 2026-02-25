import toast from 'react-hot-toast'
import { axios, setSession, authApi } from '@/lib'
import { create } from 'zustand'
import { IUser, AuthStore, ILoginResponse } from './type'

export const useAuth = create<AuthStore>()((set, get) => ({
  // State
  isAuthenticated: false,
  isInitialized: false,
  user: null,
  userRole: null,

  // Setters
  setIsAuthenticated: (value) => set({ isAuthenticated: value }),
  setIsInitialized: (value) => set({ isInitialized: value }),
  setUserRole: (role) => {
    set({ userRole: role })
    localStorage.setItem('userRole', role)
  },

  // Initialize authentication state
  initialize: async () => {
    try {
      const accessToken = localStorage.getItem('token')

      if (!accessToken) {
        set({
          isAuthenticated: false,
          isInitialized: true,
          user: null,
          userRole: null,
        })
        return
      }

      // Retrieve stored role, default to 'vendor' for now
      const storedRole = localStorage.getItem('userRole') as 'SUPER_ADMIN' | 'VENDOR' | null

      // Set session and fetch user data
      setSession(accessToken)

      const userResponse = await axios.get(`${authApi.getUser}`)

      if (userResponse?.data?.authenticated) {
        const userDetails = userResponse.data.data as IUser['data']
        localStorage.setItem('userRole', userDetails?.role || 'VENDOR')
        set({
          isAuthenticated: true,
          isInitialized: true,
          user: userDetails,
          userRole: (userDetails?.role as any) || 'VENDOR',
          menuItems: null,
        })
      } else {
        set({
          isAuthenticated: false,
          isInitialized: true,
          user: null,
          userRole: null,
        })
        console.log('You are not authorized to access this page')
      }
    } catch (error) {
      console.error('Authentication initialization failed:', error)
      set({
        isAuthenticated: false,
        isInitialized: true,
        user: null,
        userRole: null,
      })
    }
  },

  // Login user
  login: async (response: ILoginResponse) => {
    try {
      const result = response?.data
      setSession(result?.token)

      get().initialize()
      return result
    } catch (error) {
      toast.error('Login Failed')
    }
  },

  // Logout user
  logout: () => {
    try {
      setSession(null)
      localStorage.removeItem('token')

      set({
        isAuthenticated: false,
        user: null,
        userRole: null,
        menuItems: null,
      })

      localStorage.removeItem('userRole')

      // Re-initialize to ensure clean state
      get().initialize()
    } catch (error) {
      console.error('Logout failed:', error)
    }
  },
}))
