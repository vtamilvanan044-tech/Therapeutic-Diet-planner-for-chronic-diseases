// src/services/api.js
// 🔥 COMPLETE FIXED VERSION with updateDiseases method
import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: 'http://localhost:8080/api',  // Spring Boot backend
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - Add JWT token automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('patientToken') || localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - Handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('patientToken');
      localStorage.removeItem('adminToken');
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// 🔥 PATIENT APIs (UPDATED with updateDiseases)
export const patientAPI = {
  // Save patient details
  save: (data) => api.post('/patient/save', data),
  
  // Get foods by diseases + age
  foods: (data) => api.post('/patient/foods', data),
  
  // 🔥 NEW: Update diseases (for DiseaseSelector)
  updateDiseases: (diseases) => api.post('/patient/update-diseases', { diseases }),
  
  // Save meal log
  mealLogSave: (data) => api.post('/patient/meal-log', data),
  
  // Get meal history
  mealHistory: (patientId) => api.get(`/patient/history/${patientId}`),
  
  // Send feedback
  sendFeedback: (data) => api.post('/patient/feedback', data),
  
  smartFoods: (diseases, ageGroup, mealTime) => 
    api.post('/patient/smart-foods', { 
      diseases, 
      ageGroup, 
      mealTime 
    }),
  
  // Get patient profile
  getProfile: (patientId) => api.get(`/patient/profile/${patientId}`),
};

// ADMIN APIs
export const adminAPI = {
  // Admin login
  login: (credentials) => api.post('/admin/login', credentials),
  
  // Get all patients
  getPatients: () => api.get('/admin/patients'),
  
  // Get patient meal history
  patientHistory: (patientId) => api.get(`/admin/history/${patientId}`),
  
  // Get all feedbacks
  getFeedbacks: () => api.get('/admin/feedbacks'),
  
  // Reply to feedback
  replyFeedback: (data) => api.post('/admin/feedback-reply', data),
  
  // Send SMS
  sendSMS: (data) => api.post('/admin/sms', data),
  
  // Get analytics
  analytics: () => api.get('/admin/analytics'),
};

// Export default axios instance for custom use
export default api;
