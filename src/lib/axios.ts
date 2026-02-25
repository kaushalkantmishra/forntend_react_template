import axios, { AxiosRequestConfig, AxiosResponse } from 'axios'

// ----------------------------------------------------------------------

export type { AxiosRequestConfig, AxiosResponse }
// export const BASE_URI = 'https://jharkhandegovernance.com/auth'
// export const BASE_URI = 'https://aadrikainfomedia.com/auth' 
export const BASE_URI = 'http://localhost:3018'
// export const BASE_URI = 'http://localhost:8000'
const axiosInstance = axios.create({
  baseURL: BASE_URI,
})

axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      // set token to header
      config.headers['Authorization'] = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)
// intercept every response
axiosInstance.interceptors.response.use(
  (response) => {
    if (response.data?.authenticated == 'false') {
      delete axiosInstance.defaults.headers.common.Authorization
      localStorage.removeItem('token')
      localStorage.removeItem('refreshToken')
      localStorage.setItem('authenticated', response.data?.authenticated)
      alert('Session Expired')
      location.reload()
    }
    return response
  },
  async (error) => {
    // return Promise.reject(new Error(error))
    return Promise.reject(error)
  }
)

export default axiosInstance
