// src/components/admin/AdminLogin.js - PATIENT LOGIN SAME DESIGN
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:8080/api/auth';

const AdminLogin = () => {
  const [isActive, setIsActive] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const containerRef = useRef(null);
  const navigate = useNavigate();

  const toggleForm = (type) => {
    setIsActive(type === 'register');
    setError('');
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    console.log('🔐 Admin Login Attempt:', loginData);

    // Demo credentials check
    if (loginData.username === 'admin' && loginData.password === 'admin123') {
      localStorage.setItem('adminToken', 'demo-admin-123');
      console.log('✅ Admin Login Success');
      setTimeout(() => {
        navigate('/admin/dashboard', { replace: true });
      }, 500);
      setLoading(false);
      return;
    }

    setTimeout(() => {
      setError('❌ Invalid credentials! Try: admin / admin123');
      setLoading(false);
    }, 1000);
  };

  useEffect(() => {
    if (containerRef.current) {
      if (isActive) {
        containerRef.current.classList.add('active');
      } else {
        containerRef.current.classList.remove('active');
      }
    }
  }, [isActive]);

  return (
    <div style={{
      margin: 0,
      padding: 0,
      boxSizing: 'border-box',
      fontFamily: "'Poppins', sans-serif",
      color: '#fff',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: '#25252b'
    }}>
      <div 
        ref={containerRef}
        className="container"
        style={{
          position: 'relative',
          width: '750px',
          height: '450px',
          border: '2px solid #3394e4',
          boxShadow: '0 0 25px #338ee4',
          overflow: 'hidden'
        }}
      >
        {/* Error Message */}
        {error && (
          <div style={{
            position: 'absolute',
            top: '10px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(51, 201, 228, 0.9)',
            color: '#fff',
            padding: '10px 20px',
            borderRadius: '5px',
            fontSize: '14px',
            zIndex: 1000,
            maxWidth: '90%'
          }}>
            {error}
          </div>
        )}

        {/* Curved Shapes */}
        <div 
          className="curved-shape"
          style={{
            position: 'absolute',
            right: 0,
            top: '-5px',
            height: '600px',
            width: '850px',
            background: 'linear-gradient(45deg, #25252b, #33bbe4)',
            transform: isActive ? 'rotate(0deg) skewY(0deg)' : 'rotate(10deg) skewY(40deg)',
            transformOrigin: 'bottom right',
            transition: '1.5s ease',
            transitionDelay: isActive ? '.5s' : '1.6s'
          }}
        />
        <div 
          className="curved-shape2"
          style={{
            position: 'absolute',
            left: '250px',
            top: '100%',
            height: '700px',
            width: '850px',
            background: '#25252b',
            borderTop: '3px solid #33a3e4',
            transform: isActive ? 'rotate(-11deg) skewY(-41deg)' : 'rotate(0deg) skewY(0deg)',
            transformOrigin: 'bottom left',
            transition: '1.5s ease',
            transitionDelay: isActive ? '1.2s' : '.5s'
          }}
        />

        {/* ADMIN LOGIN FORM */}
        <div className="form-box Login" style={{
          position: 'absolute',
          top: 0,
          width: '50%',
          height: '100%',
          display: 'flex',
          justifyContent: 'center',
          flexDirection: 'column',
          left: 0,
          padding: '0 40px'
        }}>
          <h2 className="animation" style={{'--D': 0, '--S': 21, fontSize: '32px', textAlign: 'center'}}>
             Admin Login
          </h2>
          <form onSubmit={handleLoginSubmit} style={{display: 'block'}}>
            <div className="input-box animation" style={{'--D': 1, '--S': 22, position: 'relative', width: '100%', height: '50px', marginTop: '25px'}}>
              <input 
                type="text" 
                required 
                value={loginData.username}
                onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                disabled={loading}
                style={{
                  width: '100%',
                  height: '100%',
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: '16px',
                  color: '#fff',
                  fontWeight: '600',
                  borderBottom: '2px solid #fff',
                  paddingRight: '23px',
                  paddingLeft: '5px',
                  transition: '.5s',
                  opacity: loading ? 0.6 : 1
                }}
              />
              <label style={{
                position: 'absolute',
                top: loginData.username ? '-5px' : '50%',
                left: '5px',
                transform: loginData.username ? 'translateY(0)' : 'translateY(-50%)',
                fontSize: loginData.username ? '14px' : '16px',
                color: loginData.username ? '#33c1e4' : '#fff',
                transition: '.5s',
                pointerEvents: 'none'
              }}>
                Username
              </label>
            </div>

            <div className="input-box animation" style={{'--D': 2, '--S': 23, position: 'relative', width: '100%', height: '50px', marginTop: '25px'}}>
              <input 
                type="password" 
                required
                value={loginData.password}
                onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                disabled={loading}
                style={{
                  width: '100%',
                  height: '100%',
                  background: 'transparent',
                  border: 'none',
                  outline: 'none',
                  fontSize: '16px',
                  color: '#fff',
                  fontWeight: '600',
                  borderBottom: '2px solid #fff',
                  paddingRight: '23px',
                  paddingLeft: '5px',
                  transition: '.5s',
                  opacity: loading ? 0.6 : 1
                }}
              />
              <label style={{
                position: 'absolute',
                top: loginData.password ? '-5px' : '50%',
                left: '5px',
                transform: loginData.password ? 'translateY(0)' : 'translateY(-50%)',
                fontSize: loginData.password ? '14px' : '16px',
                color: loginData.password ? '#339de4' : '#fff',
                transition: '.5s',
                pointerEvents: 'none'
              }}>
                Password
              </label>
            </div>

            <div className="input-box animation" style={{'--D': 3, '--S': 24, position: 'relative', width: '100%', height: '45px', marginTop: '25px'}}>
              <button 
                className="btn" 
                type="submit" 
                disabled={loading}
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '45px',
                  background: 'transparent',
                  borderRadius: '40px',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  fontSize: '16px',
                  fontWeight: '600',
                  border: '2px solid #33cfe4',
                  overflow: 'hidden',
                  zIndex: 1,
                  opacity: loading ? 0.7 : 1
                }}
              >
                <div style={{
                  position: 'absolute',
                  height: '300%',
                  width: '100%',
                  background: 'linear-gradient(#25252b, #3386e4, #25252b, #33b2e4)',
                  top: loading ? '0%' : '-100%',
                  left: 0,
                  zIndex: -1,
                  transition: '.5s'
                }} />
                {loading ? 'Logging in...' : 'Admin Login'}
              </button>
            </div>

            <div className="regi-link animation" style={{'--D': 4, '--S': 25, fontSize: '14px', textAlign: 'center', margin: '20px 0 10px'}}>
              <p style={{color: '#94a3b8'}}>
               
              </p>
            </div>
          </form>
        </div>

        {/* ADMIN LOGIN INFO */}
        <div className="info-content Login" style={{
          position: 'absolute',
          top: 0,
          height: '100%',
          width: '50%',
          display: 'flex',
          justifyContent: 'center',
          flexDirection: 'column',
          right: 0,
          textAlign: 'right',
          padding: '0 40px 60px 150px'
        }}>
          <h2 className="animation" style={{'--D': 0, '--S': 20, textTransform: 'uppercase', fontSize: '36px', lineHeight: 1.3}}>
            ADMIN DASHBOARD!
          </h2>
          <p className="animation" style={{'--D': 1, '--S': 21, fontSize: '16px'}}>
            Access patient management, clinic analytics & therapeutic diet plan approvals.
          </p>
        </div>

        {/* SAME CSS ANIMATIONS */}
        <style jsx>{`
          .container .form-box.Login .animation {
            transform: translateX(0%);
            transition: .7s;
            opacity: 1;
            transition-delay: calc(.1s * var(--S));
          }
          .container.active .form-box.Login .animation {
            transform: translateX(-120%);
            opacity: 0;
            transition-delay: calc(.1s * var(--D));
          }
          .form-box.Register .animation {
            transform: translateX(120%);
            transition: .7s ease;
            opacity: 0;
            filter: blur(10px);
            transition-delay: calc(.1s * var(--S));
          }
          .container.active .form-box.Register .animation {
            transform: translateX(0%);
            opacity: 1;
            filter: blur(0px);
            transition-delay: calc(.1s * var(--li));
          }
          .input-box input:focus {
            border-bottom: 2px solid #33dee4;
          }
          .btn:hover div {
            top: 0 !important;
          }
          .info-content.Login .animation {
            transform: translateX(0);
            transition: .7s ease;
            transition-delay: calc(.1s * var(--S));
            opacity: 1;
            filter: blur(0px);
          }
          .container.active .info-content.Login .animation {
            transform: translateX(120%);
            opacity: 0;
            filter: blur(10px);
            transition-delay: calc(.1s * var(--D));
          }
          .info-content.Register .animation {
            transform: translateX(-120%);
            transition: .7s ease;
            opacity: 0;
            filter: blur(10px);
            transition-delay: calc(.1s * var(--S));
          }
          .container.active .info-content.Register .animation {
            transform: translateX(0%);
            opacity: 1;
            filter: blur(0);
            transition-delay: calc(.1s * var(--li));
          }
        `}</style>
      </div>
    </div>
  );
};

export default AdminLogin;
