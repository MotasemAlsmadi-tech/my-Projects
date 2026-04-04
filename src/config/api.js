import axios from 'axios'

const baseURL = import.meta.env.VITE_SERVICENOW_BASE_URL || ''

export const apiClient = axios.create({
  baseURL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const username = import.meta.env.VITE_SN_USERNAME
  const password = import.meta.env.VITE_SN_PASSWORD
  if (username && password) {
    config.auth = { username, password }
  }
  return config
})

apiClient.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      console.error('[API] Unauthorized — check credentials')
    }
    return Promise.reject(err)
  }
)
