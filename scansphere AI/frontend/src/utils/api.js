import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Handle response errors
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error.response?.data || error)
  }
)

export const authAPI = {
  login: (email, password) => api.post('/auth/login', { email, password }),
  register: (email, password, name, role) =>
    api.post('/auth/register', { email, password, name, role }),
  verifyToken: () => api.get('/auth/verify'),
}

export const reportAPI = {
  upload: (formData) =>
    api.post('/reports/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  getAll: () => api.get('/reports'),
  getById: (id) => api.get(`/reports/${id}`),
  delete: (id) => api.delete(`/reports/${id}`),
}

export const historyAPI = {
  getAll: () => api.get('/history'),
  getComparison: (reportId1, reportId2) =>
    api.get(`/history/compare?report1=${reportId1}&report2=${reportId2}`),
}

export const hospitalAPI = {
  getNearby: (lat, lng) => api.get(`/hospitals/nearby?lat=${lat}&lng=${lng}`),
  getAll: () => api.get('/hospitals'),
  notifyEmergency: (data) => api.post('/hospitals/emergency', data),
}

export const medicineAPI = {
  verify: (medicines, symptoms) =>
    api.post('/medicine/verify', { medicines, symptoms }),
  getAll: () => api.get('/medicine'),
}

export const doctorAPI = {
  getPatients: () => api.get('/doctor/patients'),
  getPatientReports: (patientId) => api.get(`/doctor/patients/${patientId}/reports`),
  addNote: (patientId, reportId, notes) =>
    api.post(`/doctor/notes`, { patientId, reportId, notes }),
}

export const assistantAPI = {
  chat: (message, conversationHistory = []) =>
    api.post('/assistant/chat', { message, conversation_history: conversationHistory }),
}

export default api

