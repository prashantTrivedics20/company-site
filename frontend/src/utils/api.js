import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

export const submitContact = (data) => api.post('/contact', data)
export const sendChatMessage = (message, sessionId) => api.post('/chat', { message, sessionId })

export default api
