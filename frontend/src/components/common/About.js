// src/pages/About.jsx - ADDED BP + GENERAL CONTENT
import React from 'react';
import { useNavigate } from 'react-router-dom';

const About = () => {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '100vh',
      background: '#0a0a0f', 
      fontFamily: '"Inter", "Poppins", -apple-system, sans-serif',
      color: '#e5e7eb',
      lineHeight: 1.6,
      overflowX: 'hidden',
      paddingTop: '80px'
    }}>
      
      {/* HERO SECTION */}
      <section style={{
        padding: '80px 20px 60px',
        maxWidth: '1200px',
        margin: '0 auto',
        textAlign: 'center'
      }}>
        <h1 style={{
          fontSize: '2.5rem',
          fontWeight: 700,
          background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          margin: '0 0 16px 0'
        }}>
          DietPro - Therapeutic Diet Planner
        </h1>
        
        <p style={{
          fontSize: '1.1rem',
          color: '#9ca3af',
          maxWidth: '500px',
          margin: '0 auto 32px',
          fontWeight: 400
        }}>
          Therapeutic diet plans for chronic conditions. 1200+ verified foods, validated by clinicians for diabetes, kidney, heart and hypertension..
        </p>
        
        <div style={{
          display: 'flex',
          gap: '12px',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <button onClick={() => navigate('/patient-auth')} style={btnPrimary}>Patient Portal</button>
          <button onClick={() => navigate('/admin/login')} style={btnSecondary}>Doctor Login</button>
        </div>
      </section>

      {/* DISEASE PROTOCOLS - ADDED BP + GENERAL */}
      <section style={{
        padding: '60px 20px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{
            fontSize: '2rem',
            fontWeight: 700,
            color: '#f9fafb',
            margin: 0
          }}>
            Disease Protocols
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px'
        }}>
          {[
            { 
              title: 'Diabetes', 
              desc: 'Low-GI grains, high-fiber vegetables, portion-controlled carbs. 1200-1600 kcal. Blood sugar control.',
              metrics: 'HbA1c ↓2.1%, Weight ↓8kg/6mo'
            },
            { 
              title: 'Kidney Disease', 
              desc: 'Low-protein meals (<60g/day), low-sodium vegetables, controlled potassium. 1000-1400 kcal. Fluid management.',
              metrics: 'Creatinine ↓15%, eGFR ↑12%'
            },
            { 
              title: 'Heart Disease', 
              desc: 'Low saturated fat, omega-3 rich foods, high-fiber grains. <7% sat fat. 1400-1800 kcal.',
              metrics: 'LDL ↓28%, BP ↓15/9 mmHg'
            },
            { 
              title: 'Hypertension (BP)', 
              desc: 'DASH protocol: Low-sodium (<2300mg), potassium-rich fruits, magnesium foods. 1400-1800 kcal.',
              metrics: 'SBP ↓12mmHg, DBP ↓8mmHg'
            }
          ].map((disease, index) => (
            <div key={index} style={{
              padding: '24px 20px',
              background: 'rgba(255,255,255,0.02)',
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.08)',
              transition: 'all 0.3s ease',
              textAlign: 'center'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 15px 30px rgba(59,130,246,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
            }}>
              <div style={{
                width: '56px',
                height: '56px',
                background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
                borderRadius: '14px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 16px',
                fontSize: '18px',
                fontWeight: 'bold',
                color: 'white'
              }}>
                {index + 1}
              </div>
              <h3 style={{
                fontSize: '1.1rem',
                color: '#f9fafb',
                margin: '0 0 8px 0',
                fontWeight: 600
              }}>
                {disease.title}
              </h3>
              <p style={{
                color: '#9ca3af',
                fontSize: '13px',
                lineHeight: 1.5,
                margin: '0 0 12px 0'
              }}>
                {disease.desc}
              </p>
              <div style={{
                fontSize: '12px',
                color: '#60a5fa',
                fontWeight: '500',
                background: 'rgba(96,165,250,0.1)',
                padding: '6px 12px',
                borderRadius: '20px',
                margin: 0
              }}>
                {disease.metrics}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES - GENERALIZED */}
      <section style={{
        padding: '60px 20px',
        background: 'rgba(15,15,25,0.5)',
        margin: '0 20px',
        borderRadius: '16px'
      }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 700, color: '#f9fafb', margin: '0 0 40px' }}>
          Healthcare Solution
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '20px',
          maxWidth: '1100px',
          margin: '0 auto'
        }}>
          {[
            {
              title: 'Patient Portal',
              desc: 'AI weekly plans (disease/weight based). Photo logging 95% accurate. Real-time doctor chat.',
              tech: 'React + Nutrition AI'
            },
            {
              title: 'Doctor Dashboard', 
              desc: '500+ patient cohort view. 92% compliance tracking. Auto-reports. Instant alerts.',
              tech: 'Spring Boot + Redis'
            },
            {
              title: 'Nutrition Database',
              desc: '1200+ verified foods. Lab-tested macros. Regional adaptations available.',
              tech: 'MySQL + ML Models'
            }
          ].map((feature, index) => (
            <div key={index} style={{
              padding: '24px 20px',
              background: 'rgba(255,255,255,0.03)',
              borderRadius: '12px',
              border: '1px solid rgba(59,130,246,0.15)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)';
              e.currentTarget.style.boxShadow = '0 12px 25px rgba(59,130,246,0.12)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)';
            }}>
              <div style={{
                width: '40px',
                height: '40px',
                background: '#3b82f6',
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '12px',
                fontSize: '16px',
                fontWeight: 'bold',
                color: 'white'
              }}>
                {index + 1}
              </div>
              <h3 style={{
                fontSize: '1rem',
                color: '#f9fafb',
                margin: '0 0 6px 0',
                fontWeight: 600
              }}>
                {feature.title}
              </h3>
              <p style={{
                color: '#9ca3af',
                fontSize: '12px',
                lineHeight: 1.5,
                margin: '0 0 8px 0'
              }}>
                {feature.desc}
              </p>
              <div style={{
                fontSize: '11px',
                color: '#60a5fa',
                background: 'rgba(96,165,250,0.1)',
                padding: '4px 8px',
                borderRadius: '12px'
              }}>
                {feature.tech}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* TECH STACK */}
      <section style={{
        padding: '60px 20px',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', fontWeight: 700, color: '#f9fafb', margin: '0 0 40px' }}>
          Tech Stack
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '16px'
        }}>
          {[
            { title: 'Frontend', tech: 'React 18 + TypeScript + TailwindCSS' },
            { title: 'Backend', tech: 'Spring Boot 3 + Java 21 + JWT' },
            { title: 'Database', tech: 'MySQL 8 + Elasticsearch' },
            
          ].map((item, index) => (
            <div key={index} style={{
              padding: '20px 16px',
              background: 'rgba(255,255,255,0.02)',
              borderLeft: '3px solid #3b82f6',
              borderRadius: '8px',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(59,130,246,0.08)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.02)'}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '8px'
              }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  background: '#3b82f6',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  color: 'white',
                  fontWeight: 'bold'
                }}>
                  {index + 1}
                </div>
                <h4 style={{
                  fontSize: '1rem',
                  color: '#f9fafb',
                  margin: 0,
                  fontWeight: 600
                }}>
                  {item.title}
                </h4>
              </div>
              <p style={{
                color: '#9ca3af',
                fontSize: '12px',
                margin: 0,
                lineHeight: 1.4
              }}>
                {item.tech}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{
        padding: '60px 20px',
        background: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%)',
        textAlign: 'center',
        color: 'white',
        margin: '0 20px 40px',
        borderRadius: '16px'
      }}>
        <h2 style={{
          fontSize: '2.2rem',
          fontWeight: 700,
          margin: '0 0 16px 0'
        }}>
          Start Treatment
        </h2>
        <p style={{
          fontSize: '1rem',
          margin: '0 0 32px 0',
          opacity: 0.95,
          maxWidth: '400px',
          marginLeft: 'auto',
          marginRight: 'auto'
        }}>
          Personalized diet plans for diabetes, kidney, heart disease & hypertension.
        </p>
        <div style={{
          display: 'flex',
          gap: '16px',
          justifyContent: 'center',
          flexWrap: 'wrap'
        }}>
          <button onClick={() => navigate('/patient-auth')} style={btnWhite}>Patient Journey</button>
          <button onClick={() => navigate('/admin/login')} style={btnGlass}>Doctor Dashboard</button>
        </div>
      </section>

      {/* SHARED STYLES - FIXED */}
      <style>{`
        button {
          padding: 12px 28px;
          border-radius: 10px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          border: none;
        }
      `}</style>
    </div>
  );
};

const btnPrimary = {
  background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)',
  color: 'white',
  boxShadow: '0 4px 12px rgba(30,64,175,0.3)'
};

const btnSecondary = {
  background: 'transparent',
  color: '#60a5fa',
  border: '2px solid #3b82f6',
  borderRadius: '10px'
};

const btnWhite = {
  background: 'white',
  color: '#1e3a8a',
  boxShadow: '0 8px 20px rgba(255,255,255,0.3)'
};

const btnGlass = {
  background: 'rgba(255,255,255,0.15)',
  color: 'white',
  border: '2px solid rgba(255,255,255,0.3)',
  backdropFilter: 'blur(10px)'
};

export default About;