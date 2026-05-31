// 🚀 Dashboard.js - PROFESSIONAL MODERN DESIGN (No Emojis)
import React, { useState, useEffect, useRef } from 'react';
import PatientForm from './PatientForm';
import Profile from './Profile';
import DiseaseSelector from './DiseaseSelector';
import FoodList from './FoodList';
import Feedback from './Feedback';
import HealthMonitor from './HealthMonitor';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('form');
  const [patientData, setPatientData] = useState(null);
  const [selectedFoods, setSelectedFoods] = useState([]);
  const [patientDiseases, setPatientDiseases] = useState([]);
  const [patientSeverityList, setPatientSeverityList] = useState([]);
  const [patientAge, setPatientAge] = useState(30);
  const [patientId, setPatientId] = useState(null);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [showAlreadyRegistered, setShowAlreadyRegistered] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const sidebarRef = useRef(null);

  useEffect(() => {
    checkEnrollmentStatus();
  }, []);

  const checkEnrollmentStatus = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      
      if (!token) {
        setActiveTab('form');
        setLoading(false);
        return;
      }

      const response = await fetch('http://localhost:8080/api/patient/profile', {
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const result = await response.json();
      
      if (result.status === 'success' && result.data?.enrolled) {
        const data = result.data;
        setPatientData(data);
        setIsEnrolled(true);
        setPatientId(data.id);
        setPatientAge(data.age || 30);
        setPatientDiseases(data.diseases || []);
        setActiveTab('profile');
      } else {
        setActiveTab('form');
      }
    } catch (error) {
      console.error('Check failed:', error);
      setActiveTab('form');
    } finally {
      setLoading(false);
    }
  };

  const handlePatientEnroll = (patient) => {
    const updatedPatient = { 
      ...patient, 
      id: patient.id || Date.now().toString().slice(-6),
      enrolled: true,
      diseases: [],
      healthMonitor: true
    };
    
    const currentUser = localStorage.getItem('currentUser') || 'user';
    localStorage.setItem('currentPatient', JSON.stringify(updatedPatient));
    localStorage.setItem(`patient_${currentUser}`, JSON.stringify(updatedPatient));
    
    setPatientData(updatedPatient);
    setIsEnrolled(true);
    setPatientId(updatedPatient.id);
    setPatientAge(updatedPatient.age || 30);
    setPatientDiseases([]);
    setActiveTab('profile');
  };

  const handleDiseasesUpdate = (diseasesObject) => {
    const diseasesArray = Object.keys(diseasesObject);
    const severityArray = Object.values(diseasesObject).map(d => d.severity.toLowerCase());
    
    setPatientDiseases(diseasesArray);
    setPatientSeverityList(severityArray);
    
    if (patientData) {
      const updatedPatient = { ...patientData, diseases: diseasesArray };
      const currentUser = localStorage.getItem('currentUser') || 'user';
      localStorage.setItem('currentPatient', JSON.stringify(updatedPatient));
      localStorage.setItem(`patient_${currentUser}`, JSON.stringify(updatedPatient));
      setPatientData(updatedPatient);
    }
  };

  if (loading) {
    return (
      <div style={{
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center',
        minHeight: '100vh', 
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
        color: '#1e293b', 
        fontSize: '18px', 
        fontFamily: '"Inter", sans-serif'
      }}>
        <div style={{
          padding: '40px', 
          background: 'white', 
          borderRadius: '16px',
          boxShadow: '0 20px 25px -5px rgba(0, 0,0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
        }}>
          Checking enrollment status...
        </div>
      </div>
    );
  }

  const tabs = [
    { key: 'form', name: 'Patient Enroll' },
    { key: 'profile', name: 'Profile'  },
    { key: 'health', name: 'Health Monitor' },
    { key: 'disease', name: 'Diseases', },
    { key: 'foods', name: 'Foods' },
    { key: 'feedback', name: 'Feedback' }
  ];

  const handleTabClick = (tabKey) => {
    if (tabKey === 'form' || (patientData && patientId && isEnrolled)) {
      setActiveTab(tabKey);
    } else {
      alert('Please fill personal details first!');
      setActiveTab('form');
    }
  };

  const getTabStatus = (key) => {
    return (patientData && patientId && isEnrolled) ? 'unlocked' : 'locked';
  };

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'form':
        return isEnrolled ? (
          // PROFESSIONAL SUCCESS SCREEN - NO EMOJIS
          <div style={{
            padding: '80px 60px',
            maxWidth: '800px',
            margin: '0 auto',
            textAlign: 'center',
            background: 'white',
            borderRadius: '24px',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
            border: '1px solid rgba(0, 0, 0, 0.05)'
          }}>
            <div style={{
              width: '120px', 
              height: '120px',
              background: 'linear-gradient(135deg, #10b981, #34d399)',
              borderRadius: '50%',
              margin: '0 auto 32px',
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              boxShadow: '0 20px 40px rgba(16, 185, 129, 0.3)'
            }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" fill="white"/>
              </svg>
            </div>
            
            <h1 style={{
              fontSize: '36px',
              fontWeight: '800',
              color: '#1e293b',
              marginBottom: '16px',
              fontFamily: '"Inter", sans-serif'
            }}>
              Registration Complete
            </h1>
            
            <p style={{
              fontSize: '20px',
              color: '#64748b',
              marginBottom: '48px',
              lineHeight: '1.6',
              fontWeight: '500'
            }}>
              Welcome to TheraDiet. All features are now unlocked.
            </p>

            <div style={{
              background: '#f8fafc',
              padding: '40px',
              borderRadius: '20px',
              border: '1px solid #e2e8f0',
              marginBottom: '40px'
            }}>
              <div style={{ fontSize: '18px', marginBottom: '24px', color: '#1e293b' }}>
                <strong>Patient Information</strong>
              </div>
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '20px',
                textAlign: 'left'
              }}>
                <div>
                  <div style={{ fontSize: '14px', color: '#64748b', marginBottom: '4px' }}>Full Name</div>
                  <div style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b' }}>
                    {patientData?.name}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '14px', color: '#64748b', marginBottom: '4px' }}>Phone</div>
                  <div style={{ fontSize: '18px', fontWeight: '600', color: '#1e293b' }}>
                    {patientData?.phone}
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: '14px', color: '#64748b', marginBottom: '4px' }}>Patient ID</div>
                  <div style={{ fontSize: '18px', fontWeight: '600', color: '#3b82f6' }}>
                    {patientData?.id}
                  </div>
                </div>
              </div>
            </div>

            <div style={{
              padding: '24px 32px',
              background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
              borderRadius: '16px',
              color: 'white'
            }}>
              <div style={{ fontSize: '18px', fontWeight: '700', marginBottom: '8px' }}>
                Next Steps
              </div>
              <div style={{ fontSize: '16px', opacity: '0.95' }}>
                Use the sidebar to explore Health Monitor, Diseases, Foods, and Feedback
              </div>
            </div>
          </div>
        ) : (
          <PatientForm 
            onPatientEnroll={handlePatientEnroll}
            onAlreadyRegistered={setShowAlreadyRegistered}
          />
        );

      case 'profile':
        return patientData && isEnrolled ? <Profile patientData={patientData} /> : null;
      case 'health':
        return patientData && isEnrolled ? <HealthMonitor patientId={patientId} /> : null;
      case 'disease':
        return patientData && isEnrolled ? (
          <DiseaseSelector 
            setPatientDiseases={handleDiseasesUpdate}
            patientAge={patientAge}
            patientId={patientId}
          />
        ) : null;
      case 'foods':
        return patientData && isEnrolled ? (
          <FoodList 
            patientDiseases={patientDiseases}
            patientSeverityList={patientSeverityList}
            patientAge={patientAge} 
            patientId={patientId}
            selectedFoods={selectedFoods}
          />
        ) : null;
      case 'feedback':
        return patientData && isEnrolled ? <Feedback patientId={patientId} /> : null;
      default:
        return <PatientForm onPatientEnroll={handlePatientEnroll} />;
    }
  };

  const getIcon = (iconName) => {
    const icons = {
      user: '👤',
      profile: '📋',
      chart: '📊',
      hospital: '🏥',
      utensils: '🍽️',
      message: '💬'
    };
    return icons[iconName] || '';
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
      overflowX: 'hidden'
    }}>
      <div style={{
        display: 'flex', 
        height: '100vh', 
        maxWidth: '1600px', 
        margin: '0 auto'
      }}>
        {/* MODERN PROFESSIONAL SIDEBAR */}
        <aside ref={sidebarRef} style={{
          width: sidebarCollapsed ? '72px' : '280px',
          background: 'white',
          boxShadow: '4px 0 24px rgba(0, 0, 0, 0.06)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          display: 'flex', 
          flexDirection: 'column', 
          flexShrink: 0,
          borderRight: '1px solid #e2e8f0'
        }}>
          <div style={{
            padding: '24px 20px', 
            display: 'flex', 
            justifyContent: 'center',
            borderBottom: '1px solid #f1f5f9'
          }}>
            <button 
              onClick={toggleSidebar} 
              style={{
                width: '48px', 
                height: '48px', 
                borderRadius: '12px',
                background: sidebarCollapsed ? '#3b82f6' : '#f1f5f9',
                border: 'none', 
                cursor: 'pointer', 
                transition: 'all 0.2s ease',
                color: sidebarCollapsed ? 'white' : '#64748b',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center'
              }}
              title="Toggle Sidebar"
            >
              {sidebarCollapsed ? '→' : '←'}
            </button>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: '8px 0' }}>
            {!sidebarCollapsed && (
              <div style={{
                padding: '28px 24px 20px',
                borderBottom: '1px solid #f1f5f9'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                  <div style={{
                    width: '48px', 
                    height: '48px',
                    background: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
                    borderRadius: '16px', 
                    display: 'flex', 
                    alignItems: 'center',
                    justifyContent: 'center', 
                    fontSize: '18px', 
                    fontWeight: '700',
                    color: 'white', 
                    boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                  }}>
                    TD
                  </div>
                  <div>
                    <h3 style={{ fontSize: '20px', fontWeight: '700', color: '#1e293b', margin: 0 }}>
                      TheraDiet
                    </h3>
                    <div style={{ fontSize: '12px', color: '#64748b' }}>Patient Portal</div>
                  </div>
                </div>

                {patientData && (
                  <div style={{
                    padding: '20px',
                    background: '#f8fafc',
                    borderRadius: '16px',
                    border: '1px solid #e2e8f0'
                  }}>
                    <div style={{ fontSize: '14px', color: '#64748b', marginBottom: '8px' }}>
                      Current Patient
                    </div>
                    <div style={{ fontSize: '16px', fontWeight: '600', color: '#1e293b' }}>
                      {patientData.name}
                    </div>
                    <div style={{ fontSize: '13px', color: '#64748b' }}>
                      ID: {patientData.id}
                    </div>
                  </div>
                )}
              </div>
            )}

            <nav style={{ padding: '12px 0' }}>
              {tabs.map((tab) => {
                const status = getTabStatus(tab.key);
                const isActive = activeTab === tab.key;
                
                return (
                  <button 
                    key={tab.key} 
                    onClick={() => handleTabClick(tab.key)} 
                    disabled={status === 'locked'}
                    style={{
                      width: '100%', 
                      padding: '16px 24px', 
                      margin: '4px 16px',
                      background: isActive ? '#3b82f6' : 'transparent',
                      color: isActive ? 'white' : '#1e293b',
                      border: `1px solid ${isActive ? 'transparent' : '#e2e8f0'}`,
                      borderRadius: '12px', 
                      cursor: status === 'locked' ? 'not-allowed' : 'pointer',
                      opacity: status === 'locked' ? 0.5 : 1,
                      transition: 'all 0.2s ease', 
                      fontWeight: isActive ? '600' : '500',
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '16px',
                      fontSize: '15px'
                    }}
                  >
                    <span style={{ 
                      fontSize: '20px',
                      minWidth: '24px',
                      textAlign: 'center'
                    }}>
                      {status === 'locked' ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                        </svg>
                      ) : (
                        getIcon(tab.icon)
                      )}
                    </span>
                    {!sidebarCollapsed && tab.name}
                  </button>
                );
              })}
            </nav>
          </div>
        </aside>

        <main style={{
          flex: 1, 
          overflowY: 'auto', 
          padding: sidebarCollapsed ? '48px 48px' : '48px'
        }}>
          <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
            {renderTabContent()}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
