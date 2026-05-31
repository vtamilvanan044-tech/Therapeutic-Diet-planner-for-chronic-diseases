// DiseaseSelector.jsx - NEW CSS + WORKING IMAGES
import React, { useState } from 'react';

const DiseaseSelector = ({ setPatientDiseases, patientAge, patientId }) => {
  const [selectedDiseases, setSelectedDiseases] = useState({});
  const [showFoodOptions, setShowFoodOptions] = useState(false);
  const [loading, setLoading] = useState(false);

  const diseaseList = [
    { 
      id: 'diabetes', 
      name: 'Diabetes Type 2',
      color: '#ef4444',
      desc: 'Strict carb control needed',
      image: 'https://images.pexels.com/photos/7653347/pexels-photo-7653347.jpeg',
      severityOptions: ['Low', 'Normal', 'high']
    },
    { 
      id: 'bp', 
      name: 'Hypertension',
      color: '#f59e0b',
      desc: 'Low sodium DASH diet',
      image: 'https://images.pexels.com/photos/5721676/pexels-photo-5721676.jpeg',
      severityOptions: ['Low', 'Normal', 'High']
    },
    { 
      id: 'heart', 
      name: 'Heart Disease',
      color: '#dc2626',
      desc: 'Low cholesterol diet',
      image: 'https://www.shutterstock.com/shutterstock/photos/2303807305/display_1500/stock-vector-human-heart-wireframe-world-heart-day-concept-banner-template-glowing-low-poly-futuristic-modern-2303807305.jpg',
      severityOptions: ['Stage 1', 'Stage 2', 'Stage 3']
    },
    { 
      id: 'kidney', 
      name: 'Kidney Disease',
      color: '#3b82f6',
      desc: 'Protein restriction',
      image: 'https://as1.ftcdn.net/v2/jpg/09/07/67/52/1000_F_907675295_UHQMyQzx4E86JEpQaRlaxebm7SRqLe3O.jpg',
      severityOptions: ['Stage 1', 'Stage 2', 'Stage 3']
    }
  ];

  const toggleDiseaseSeverity = (diseaseId, severity) => {
    setSelectedDiseases(prev => {
      const current = prev[diseaseId];
      if (current?.severity === severity) {
        const newState = { ...prev };
        delete newState[diseaseId];
        setShowFoodOptions(Object.keys(newState).length === 0);
        return newState;
      } else {
        const newState = { ...prev, [diseaseId]: { severity } };
        setShowFoodOptions(true);
        return newState;
      }
    });
  };

  const getSelectedCount = () => Object.keys(selectedDiseases).length;

  const handleSubmit = async () => {
    if (getSelectedCount() === 0) {
      alert('Please select at least one condition.');
      return;
    }
    setLoading(true);
    try {
      if (patientId) {
        await fetch(`http://localhost:8080/api/patient/${patientId}/diseases`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ diseases: selectedDiseases })
        });
      }
      if (setPatientDiseases) setPatientDiseases(selectedDiseases);
      alert(`Profile saved! ${getSelectedCount()} conditions selected.`);
    } catch (error) {
      alert('Save failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.h1}>Medical Profile</h1>
          <p style={styles.p}>Select conditions for diet plans</p>
          <div style={styles.progress}>
            <div style={styles.progressBar}>
              <div style={{ ...styles.progressFill, width: `${(getSelectedCount() / 4) * 100}%` }} />
            </div>
            <span style={styles.progressText}>{getSelectedCount()}/4</span>
          </div>
        </div>
        {patientId && (
          <div style={styles.patientCard}>
            <div style={styles.patientId}>{patientId}</div>
            <div style={styles.patientAge}>{patientAge || '?'} yrs</div>
          </div>
        )}
      </div>

      <div style={styles.layout}>
        <div style={styles.left}>
          <h2 style={styles.h2}>Conditions</h2>
          
          <div style={styles.grid}>
            {diseaseList.map(({ id, name, color, desc, image, severityOptions }) => {
              const isSelected = !!selectedDiseases[id];
              const currentSeverity = selectedDiseases[id]?.severity;

              return (
                <div key={id} style={{ 
                  ...styles.diseaseCard, 
                  borderColor: isSelected ? color : '#e2e8f0',
                  boxShadow: isSelected ? `0 0 0 3px ${color}20` : '0 4px 12px rgba(0,0,0,0.08)'
                }}>
                  <div style={styles.imageContainer}>
                    <img 
                      src={image} 
                      alt={name}
                      style={styles.diseaseImage}
                      loading="lazy"
                    />
                    {isSelected && (
                      <div style={styles.badge}>
                        <span>✓</span> {currentSeverity}
                      </div>
                    )}
                  </div>
                  
                  <div style={styles.cardBody}>
                    <h3 style={styles.cardTitle}>{name}</h3>
                    <p style={styles.cardText}>{desc}</p>
                    
                    <select
                      value={currentSeverity || ''}
                      onChange={e => e.target.value && toggleDiseaseSeverity(id, e.target.value)}
                      style={{ 
                        ...styles.dropdown, 
                        borderColor: isSelected ? color : '#d1d5db',
                        backgroundColor: isSelected ? color + '10' : 'white'
                      }}
                    >
                      <option value="">Choose severity</option>
                      {severityOptions.map(option => (
                        <option key={option} value={option}>{option}</option>
                      ))}
                    </select>
                  </div>
                </div>
              );
            })}
          </div>

          {showFoodOptions && (
            <div style={styles.successBanner}>
              <span>🍽️</span> Ready to save diet profile!
            </div>
          )}
        </div>

        <div style={styles.right}>
          <button
            onClick={handleSubmit}
            disabled={loading || !getSelectedCount()}
            style={{
              ...styles.saveButton,
              background: getSelectedCount() ? '#10b981' : '#9ca3af',
              cursor: getSelectedCount() ? 'pointer' : 'not-allowed'
            }}
          >
            {loading ? 'Saving...' : `Save Profile (${getSelectedCount()}/4)`}
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '2rem',
    fontFamily: '-apple-system, BlinkMacSystemFont, sans-serif',
    background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
    minHeight: '100vh'
  },
  header: {
    background: 'white',
    padding: '1.5rem 2rem',
    borderRadius: '20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
    gap: '1rem'
  },
  h1: {
    fontSize: '2rem',
    fontWeight: '800',
    color: '#1e293b',
    margin: '0 0 0.5rem 0',
    lineHeight: 1.2
  },
  p: {
    fontSize: '1.1rem',
    color: '#64748b',
    margin: '0 0 1rem 0'
  },
  progress: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },
  progressBar: {
    height: '10px',
    background: '#e5e7eb',
    borderRadius: '5px',
    overflow: 'hidden'
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #10b981, #059669)',
    borderRadius: '5px',
    transition: 'width 0.4s ease'
  },
  progressText: {
    fontSize: '0.9rem',
    fontWeight: '600',
    color: '#374151'
  },
  patientCard: {
    background: 'linear-gradient(135deg, #eff6ff, #dbeafe)',
    padding: '1rem 1.25rem',
    borderRadius: '16px',
    border: '1px solid #93c5fd',
    textAlign: 'center',
    minWidth: '180px'
  },
  patientId: {
    fontSize: '1.3rem',
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: '0.25rem'
  },
  patientAge: {
    fontSize: '0.95rem',
    color: '#64748b'
  },
  layout: {
    display: 'grid',
    gridTemplateColumns: '1fr 320px',
    gap: '2rem'
  },
  left: {},
  h2: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: '1.5rem'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '1.5rem'
  },
  diseaseCard: {
    background: 'white',
    borderRadius: '20px',
    border: '2px solid transparent',
    overflow: 'hidden',
    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
    height: '420px'
  },
  imageContainer: {
    position: 'relative',
    height: '180px',
    overflow: 'hidden'
  },
  diseaseImage: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s ease'
  },
  badge: {
    position: 'absolute',
    top: '1rem',
    right: '1rem',
    background: 'rgba(16,185,129,0.95)',
    color: 'white',
    padding: '0.5rem 1rem',
    borderRadius: '25px',
    fontSize: '0.85rem',
    fontWeight: '600',
    display: 'flex',
    alignItems: 'center',
    gap: '0.25rem',
    backdropFilter: 'blur(10px)'
  },
  cardBody: {
    padding: '1.5rem',
    flex: 1,
    display: 'flex',
    flexDirection: 'column'
  },
  cardTitle: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: '#1e293b',
    margin: '0 0 0.5rem 0'
  },
  cardText: {
    color: '#6b7280',
    fontSize: '0.95rem',
    margin: '0 0 1.5rem 0',
    lineHeight: 1.5
  },
  dropdown: {
    width: '100%',
    padding: '0.75rem 1rem',
    border: '2px solid',
    borderRadius: '12px',
    fontSize: '0.95rem',
    fontWeight: '500',
    background: 'white',
    cursor: 'pointer',
    appearance: 'none'
  },
  successBanner: {
    marginTop: '1.5rem',
    padding: '1rem 1.5rem',
    background: 'linear-gradient(90deg, #ecfdf5, #d1fae5)',
    border: '1px solid #a7f3d0',
    borderRadius: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    fontWeight: '600',
    color: '#166534'
  },
  right: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem'
  },
  saveButton: {
    width: '100%',
    padding: '1.25rem 1.5rem',
    border: 'none',
    borderRadius: '16px',
    fontSize: '1.1rem',
    fontWeight: '700',
    color: 'white',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: '0 8px 25px rgba(16,185,129,0.3)'
  }
};

export default DiseaseSelector;
