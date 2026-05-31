// src/App.js - 🔥 COMPLETE WITH ABOUT US PAGE
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './styles/App.css';

import Header from './components/common/Header';
import Footer from './components/common/Footer';
import About from './components/common/About';           // ✅ NEW IMPORT
import LandingPage from './components/LandingPage';
import PatientAuth from './components/patient/PatientAuth';
import PatientDashboard from './components/patient/Dashboard';
import AdminLogin from './components/admin/AdminLogin';
import AdminDashboard from './components/admin/AdminDashboard';

const AdminRoute = ({ children }) => {
  const token = localStorage.getItem('adminToken');
  const isAdmin = token === 'demo-admin-123';
  return isAdmin ? children : <Navigate to="/admin/login" replace />;
};

const PatientRoute = ({ children }) => {
  const patientToken = localStorage.getItem('token');
  console.log('🔍 PatientRoute Token:', patientToken ? 'OK' : 'NO TOKEN!');
  return patientToken ? children : <Navigate to="/patient-auth" replace />;
};

const AppContent = () => {
  return (
    <div className="App">
      <Header />
      <main className="main-content">
        <Routes>
          {/* 🔥 LANDING PAGE - Patient Button இருக்கும் */}
          <Route path="/" element={<LandingPage />} />
          
          {/* 🔥 ABOUT US PAGE - NEW ✅ */}
          <Route path="/about" element={<About />} />
          
          {/* 🔥 PATIENT LOGIN/SIGNUP */}
          <Route path="/patient-auth" element={<PatientAuth />} />
          
          {/* 🔥 PATIENT DASHBOARD - FIXED PATH */}
          <Route 
            path="/patient"  
            element={
              <PatientRoute>
                <PatientDashboard />
              </PatientRoute>
            } 
          />
          
          {/* 🔥 ADMIN ROUTES */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route 
            path="/admin/dashboard" 
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            } 
          />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
