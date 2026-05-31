import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Footer = () => {
  const location = useLocation();
  
  // Show footer ONLY on landing page (/)
  if (location.pathname !== '/') {
    return null;
  }

  const linkStyle = {
    color: 'rgba(224,232,240,0.8)',
    textDecoration: 'none',
    fontSize: '0.9rem',
    transition: 'all 0.3s ease',
    display: 'block',
    padding: '0.4rem 0',
    fontWeight: '500'
  };

  const linkHover = {
    color: '#60a5fa',
    transform: 'translateX(4px)'
  };

  const techBadge = {
    background: 'rgba(30,64,175,0.3)',
    color: '#60a5fa',
    padding: '0.3rem 0.8rem',
    borderRadius: '20px',
    fontSize: '0.75rem',
    fontWeight: '600',
    border: '1px solid rgba(96,165,250,0.4)',
    display: 'inline-block',
    margin: '0.2rem'
  };

  return (
    <footer style={{
      background: 'linear-gradient(135deg, #0a0e17 0%, #16213e 50%, #1e1f2e 100%)',
      color: '#e2e8f0',
      padding: '2.5rem 2rem 1.5rem',
      marginTop: 'auto',
      fontFamily: '"Inter", sans-serif',
      borderTop: '1px solid rgba(37,99,235,0.3)',
      boxShadow: '0 -4px 20px rgba(0,0,0,0.3)'
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '2rem',
        marginBottom: '2rem'
      }}>
        {/* Project Info */}
        <div>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            marginBottom: '1.2rem',
            gap: '1rem'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              background: 'linear-gradient(135deg, #1e40af, #3b82f6)',
              borderRadius: '14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.4rem',
              fontWeight: '700',
              color: 'white',
              boxShadow: '0 4px 12px rgba(30,64,175,0.4)'
            }}>
              
            </div>
            <div>
              <h3 style={{ 
                fontSize: '1.5rem',
                fontWeight: '800', 
                margin: '0 0 0.2rem 0',
                background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text'
              }}>
                Therapeutic Diet Planner
              </h3>
              <div style={{
                background: 'rgba(96,165,250,0.2)',
                color: '#60a5fa',
                padding: '0.2rem 0.6rem',
                borderRadius: '12px',
                fontSize: '0.7rem',
                fontWeight: '600'
              }}>
              
              </div>
            </div>
          </div>
          <p style={{ 
            margin: 0, 
            fontSize: '0.95rem',
            lineHeight: 1.7,
            color: '#cbd5e0',
            opacity: 0.9
          }}>
            React + Spring Boot full-stack application for chronic disease nutrition management
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 style={{ 
            fontSize: '1.1rem',
            fontWeight: '700', 
            marginBottom: '1.2rem',
            color: '#f8fafc',
            letterSpacing: '0.5px'
          }}>
            Navigation
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li style={{ marginBottom: '0.8rem' }}>
              <Link 
                to="/" 
                style={linkStyle}
                onMouseEnter={(e) => Object.assign(e.target.style, linkHover)}
                onMouseLeave={(e) => Object.assign(e.target.style, linkStyle)}
              >
                Dashboard
              </Link>
            </li>
            <li style={{ marginBottom: '0.8rem' }}>
              <Link 
                to="/patient-auth" 
                style={linkStyle}
                onMouseEnter={(e) => Object.assign(e.target.style, linkHover)}
                onMouseLeave={(e) => Object.assign(e.target.style, linkStyle)}
              >
                Patient Portal
              </Link>
            </li>
            <li style={{ marginBottom: '0.8rem' }}>
              <Link 
                to="/admin/login" 
                style={linkStyle}
                onMouseEnter={(e) => Object.assign(e.target.style, linkHover)}
                onMouseLeave={(e) => Object.assign(e.target.style, linkStyle)}
              >
                Doctor Dashboard
              </Link>
            </li>
          </ul>
        </div>

        {/* Features */}
        <div>
          <h4 style={{ 
            fontSize: '1.1rem',
            fontWeight: '700', 
            marginBottom: '1.2rem',
            color: '#f8fafc'
          }}>
            Core Features
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            <li style={{ marginBottom: '0.6rem', fontSize: '0.88rem', color: '#cbd5e0' }}>
              Multi-disease support
            </li>
            <li style={{ marginBottom: '0.6rem', fontSize: '0.88rem', color: '#cbd5e0' }}>
              Real-time compliance tracking
            </li>
            <li style={{ marginBottom: '0.6rem', fontSize: '0.88rem', color: '#cbd5e0' }}>
              Tamil/English bilingual UI
            </li>
            <li style={{ fontSize: '0.88rem', color: '#cbd5e0' }}>
              Clinic analytics system
            </li>
          </ul>
        </div>

        {/* Tech & Contact */}
        <div>
          <h4 style={{ 
            fontSize: '1.1rem',
            fontWeight: '700', 
            marginBottom: '1.2rem',
            color: '#f8fafc'
          }}>
            Technology
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <span style={techBadge}>React 18</span>
            <span style={techBadge}>Spring Boot 3</span>
            <span style={techBadge}>MySQL 8</span>
            <span style={techBadge}>JWT Auth</span>
            <span style={techBadge}>REST APIs</span>
          </div>
          <div style={{ fontSize: '0.85rem', color: '#94a3b8' }}>
            <div style={{ marginBottom: '0.5rem' }}>MCA Final Year Project 2026</div>
            
          </div>
        </div>
      </div>

      {/* Copyright Divider */}
      <div style={{ 
        height: '1px',
        background: 'linear-gradient(90deg, transparent, rgba(37,99,235,0.5), transparent)',
        margin: '2rem auto 1rem',
        maxWidth: '300px'
      }}></div>

      {/* Copyright */}
      <div style={{ 
        textAlign: 'center',
        fontSize: '0.85rem',
        color: '#94a3b8',
        opacity: 0.8,
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <p style={{ margin: 0, fontWeight: '500' }}>
          © 2026 Therapeutic Diet Planner | Developed with React + Spring Boot | 
        </p>
      </div>
    </footer>
  );
};

export default Footer;
