// PatientForm.js - Complete with INLINE CSS (Copy-Paste Ready)
import React, { useState, useEffect } from 'react';

const PatientForm = ({ 
  onPatientEnroll, 
  onAlreadyRegistered,
  setPatientData, 
  setPatientId 
}) => {
  const [formData, setFormData] = useState({
    name: '', phone: '', age: '', gender: 'Male', height: '', weight: ''
  });
  
  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);
  const [loading, setLoading] = useState(false);

  // Validation functions
  const validatePhone = (phone) => /^[6-9]\d{9}$/.test(phone);
  const validateName = (name) => /^[a-zA-Z\s]{3,50}$/.test(name.trim());

  const validateField = (name, value) => {
    if (!value?.trim()) return getFieldLabel(name) + ' is required';
    
    switch (name) {
      case 'name': return !validateName(value) ? 'Minimum 3 letters, letters only' : '';
      case 'phone': 
        return value.length !== 10 ? 'Enter 10 digit number' : 
               !validatePhone(value) ? 'Must start with 6, 7, 8 or 9' : '';
      case 'age': 
        const age = parseInt(value);
        return isNaN(age) || age < 1 || age > 120 ? 'Enter valid age (1-120)' : '';
      case 'height': 
        const height = parseFloat(value);
        return isNaN(height) || height < 100 || height > 250 ? '100-250 cm' : '';
      case 'weight': 
        const weight = parseFloat(value);
        return isNaN(weight) || weight < 30 || weight > 200 ? '30-200 kg' : '';
      case 'gender': return !value ? 'Please select gender' : '';
      default: return '';
    }
  };

  const getFieldLabel = (name) => ({
    name: 'Full Name', phone: 'Phone Number', age: 'Age',
    height: 'Height', weight: 'Weight', gender: 'Gender'
  })[name];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    const error = validateField(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  };

  useEffect(() => {
    const hasErrors = Object.values(errors).some(e => e);
    const isFilled = Object.values(formData).every(v => v);
    setIsValid(!hasErrors && isFilled);
  }, [errors, formData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const finalErrors = {};
    Object.entries(formData).forEach(([key, value]) => {
      finalErrors[key] = validateField(key, value);
    });
    
    setErrors(finalErrors);
    if (Object.values(finalErrors).some(e => e)) return;

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:8080/api/patient/save', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      
      if (!response.ok || result.status === 'error') {
        if (response.status === 409 || result.message?.includes('already')) {
          if (onAlreadyRegistered) onAlreadyRegistered(true);
          setErrors(prev => ({ ...prev, phone: `Phone ${formData.phone} already registered` }));
          return;
        }
        throw new Error(result.message || 'Registration failed');
      }

      const patientId = result.data.id;
      await fetch(`http://localhost:8080/api/patient/${patientId}/diseases`, {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ diseases: [] })
      });

      const patientData = {
        id: result.data.id,
        ...formData,
        age: parseInt(formData.age),
        height: parseFloat(formData.height),
        weight: parseFloat(formData.weight),
        enrolled: true,
        diseases: []
      };

      localStorage.setItem('currentPatient', JSON.stringify(patientData));
      const currentUser = localStorage.getItem('currentUser') || 'user';
      localStorage.setItem(`patient_${currentUser}`, JSON.stringify(patientData));
      
      if (onPatientEnroll) onPatientEnroll(patientData);
      if (setPatientData) setPatientData(patientData);
      if (setPatientId) setPatientId(patientData.id);

    } catch (error) {
      setErrors(prev => ({ ...prev, phone: 'Network error. Please try again.' }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }
        
        .patient-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%);
          padding: 2rem;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow-x: hidden;
        }
        
        .patient-container::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(96, 165, 250, 0.1) 0%, transparent 50%);
          pointer-events: none;
          z-index: 0;
        }
        
        .patient-card {
          background: rgba(15, 23, 42, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(59, 130, 246, 0.2);
          border-radius: 24px;
          padding: 3rem;
          max-width: 540px;
          width: 100%;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
          position: relative;
          z-index: 1;
          animation: slideUp 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .patient-header {
          text-align: center;
          margin-bottom: 2.5rem;
          padding-bottom: 2rem;
          border-bottom: 2px solid rgba(59, 130, 246, 0.3);
        }
        
        .patient-header h2 {
          font-size: 2rem;
          font-weight: 700;
          background: linear-gradient(135deg, #60a5fa, #3b82f6, #1d4ed8);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          margin: 0 0 0.75rem 0;
          line-height: 1.2;
        }
        
        .patient-header p {
          color: #cbd5e1;
          font-size: 1.1rem;
          margin: 0;
          font-weight: 500;
        }
        
        .patient-form {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
        }
        
        .input-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.75rem;
        }
        
        .input-field {
          display: flex;
          flex-direction: column;
        }
        
        .field-label {
          margin-bottom: 0.75rem;
          color: #f8fafc;
          font-size: 0.95rem;
          font-weight: 600;
        }
        
        .field-hint {
          color: #94a3b8;
          font-weight: 400;
          font-size: 0.85rem;
          margin-left: 0.5rem;
        }
        
        .field-input {
          width: 100%;
          height: 52px;
          padding: 0 1.25rem;
          border: 2px solid rgba(148, 163, 184, 0.4);
          border-radius: 14px;
          background: rgba(30, 41, 59, 0.8);
          color: #f8fafc;
          font-size: 1rem;
          font-weight: 500;
          outline: none;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          backdrop-filter: blur(12px);
        }
        
        .field-input:focus {
          border-color: #3b82f6;
          background: rgba(15, 23, 42, 0.95);
          box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15);
          transform: translateY(-1px);
        }
        
        .field-input.error {
          border-color: #ef4444;
          box-shadow: 0 0 0 4px rgba(239, 68, 68, 0.15);
          animation: shake 0.5s ease-in-out;
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-4px); }
          75% { transform: translateX(4px); }
        }
        
        .field-input::placeholder {
          color: #64748b;
        }
        
        .field-error {
          margin-top: 0.75rem;
          padding: 0.75rem 1rem;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: 10px;
          color: #ef4444;
          font-size: 0.875rem;
          font-weight: 500;
          animation: fadeIn 0.3s ease;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        select.field-input {
          cursor: pointer;
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
          background-position: right 1rem center;
          background-repeat: no-repeat;
          background-size: 18px;
          padding-right: 2.75rem;
          appearance: none;
        }
        
        select.field-input:focus {
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%233b82f6' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
        }
        
        .submit-btn {
          height: 56px;
          border: none;
          border-radius: 16px;
          font-size: 1.1rem;
          font-weight: 600;
          cursor: pointer;
          background: rgba(71, 85, 105, 0.6);
          color: #e2e8f0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          backdrop-filter: blur(12px);
          border: 2px solid rgba(148, 163, 184, 0.3);
          margin-top: 1rem;
        }
        
        .submit-btn.active {
          background: linear-gradient(135deg, #3b82f6, #1d4ed8, #1e40af);
          color: white;
          box-shadow: 0 12px 32px rgba(59, 130, 246, 0.4);
          border-color: rgba(59, 130, 246, 0.5);
          transform: translateY(-1px);
        }
        
        .submit-btn:hover.active {
          box-shadow: 0 20px 40px rgba(59, 130, 246, 0.5);
          transform: translateY(-2px);
        }
        
        .submit-btn:active.active {
          transform: translateY(0);
        }
        
        .submit-btn:disabled {
          cursor: not-allowed;
          opacity: 0.6;
          transform: none;
          box-shadow: none;
        }
        
        .spinner {
          width: 22px;
          height: 22px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top: 2px solid white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
        
        /* Responsive */
        @media (max-width: 640px) {
          .patient-container {
            padding: 1.5rem 1rem;
          }
          
          .patient-card {
            padding: 2rem 1.5rem;
            margin: 1rem;
            border-radius: 20px;
          }
          
          .input-row {
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }
          
          .patient-header h2 {
            font-size: 1.75rem;
          }
        }
        
        @media (max-width: 480px) {
          .patient-card {
            padding: 1.75rem 1.25rem;
          }
        }
      `}</style>

      <div className="patient-container">
        <div className="patient-card">
          <div className="patient-header">
            <h2>Patient Registration</h2>
            <p>Complete your medical profile</p>
          </div>

          <form onSubmit={handleSubmit} className="patient-form">
            <InputField 
              label="Full Name *" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              error={errors.name} 
              placeholder="Enter your full name"
            />
            
            <InputField 
              label="Phone Number *" 
              name="phone" 
              value={formData.phone} 
              onChange={handleChange} 
              error={errors.phone} 
              type="tel" 
              placeholder="9876543210"
              hint="10 digits, starts with 6-9"
            />
            
            <div className="input-row">
              <InputField 
                label="Age *" 
                name="age" 
                value={formData.age} 
                onChange={handleChange} 
                error={errors.age} 
                type="number"
                inputProps={{ min: 1, max: 120 }}
                placeholder="25"
              />
              <InputField 
                label="Gender *" 
                name="gender" 
                value={formData.gender} 
                onChange={handleChange} 
                error={errors.gender}
                as="select"
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </InputField>
            </div>

            <div className="input-row">
              <InputField 
                label="Height *" 
                name="height" 
                value={formData.height} 
                onChange={handleChange} 
                error={errors.height} 
                type="number"
                inputProps={{ min: 100, max: 250, step: '0.1' }}
                placeholder="170"
                hint="cm"
              />
              <InputField 
                label="Weight *" 
                name="weight" 
                value={formData.weight} 
                onChange={handleChange} 
                error={errors.weight} 
                type="number"
                inputProps={{ min: 30, max: 200, step: '0.1' }}
                placeholder="70"
                hint="kg"
              />
            </div>

            <button 
              type="submit" 
              disabled={!isValid || loading}
              className={`submit-btn ${isValid && !loading ? 'active' : ''}`}
            >
              {loading ? (
                <>
                  <span>Processing...</span>
                  <div className="spinner" />
                </>
              ) : (
                'Complete Registration'
              )}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

// InputField Component (INLINE CSS)
const InputField = ({ 
  label, name, value, onChange, error, type = 'text', 
  inputProps = {}, as = 'input', placeholder, hint, children 
}) => {
  const InputComponent = as === 'select' ? 'select' : 'input';
  
  return (
    <div className="input-field">
      <label className="field-label" style={{ 
        marginBottom: '0.75rem', 
        color: '#f8fafc', 
        fontSize: '0.95rem', 
        fontWeight: 600 
      }}>
        {label}
        {hint && <span className="field-hint" style={{ 
          color: '#94a3b8', 
          fontWeight: 400, 
          fontSize: '0.85rem', 
          marginLeft: '0.5rem'
        }}>({hint})</span>}
      </label>
      
      <InputComponent
        name={name}
        value={value}
        onChange={onChange}
        type={type}
        placeholder={placeholder}
        className={`field-input ${error ? 'error' : ''}`}
        style={{
          width: '100%',
          height: '52px',
          padding: '0 1.25rem',
          border: error ? '2px solid #ef4444' : '2px solid rgba(148, 163, 184, 0.4)',
          borderRadius: '14px',
          background: 'rgba(30, 41, 59, 0.8)',
          color: '#f8fafc',
          fontSize: '1rem',
          fontWeight: 500,
          outline: 'none'
        }}
        {...inputProps}
      >
        {children}
      </InputComponent>
      
      {error && (
        <div className="field-error" style={{
          marginTop: '0.75rem',
          padding: '0.75rem 1rem',
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          borderRadius: '10px',
          color: '#ef4444',
          fontSize: '0.875rem',
          fontWeight: 500
        }}>
          {error}
        </div>
      )}
    </div>
  );
};

export default PatientForm;