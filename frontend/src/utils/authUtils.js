// src/utils/auth.js - YOUR CODE (PERFECT!)
export const authUtils = {
  isAuthenticated: () => {
    const patientToken = localStorage.getItem('patientToken');
    const adminToken = localStorage.getItem('adminToken');
    return !!(patientToken || adminToken);
  },

  isPatient: () => !!localStorage.getItem('patientToken'),
  isAdmin: () => !!localStorage.getItem('adminToken'),

  loginPatient: (token, patientData) => {
    localStorage.setItem('patientToken', token);
    localStorage.setItem('patientData', JSON.stringify(patientData));
  },

  loginAdmin: (token) => {
    localStorage.setItem('adminToken', token);
  },

  logout: () => {
    localStorage.removeItem('patientToken');
    localStorage.removeItem('adminToken');
    localStorage.removeItem('patientData');
  },

  getPatientData: () => {
    const data = localStorage.getItem('patientData');
    return data ? JSON.parse(data) : null;
  },

  verifyToken: (token) => {
    try {
      return token && !isTokenExpired(token);
    } catch {
      return false;
    }
  }
};

const isTokenExpired = (token) => {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp * 1000 < Date.now();
  } catch {
    return true;
  }
};

export default authUtils;
