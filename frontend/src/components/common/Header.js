// src/components/common/Header.js - 📏 SMALL HEIGHT HEADER
import React, { useState, useEffect } from 'react';
import { Link, useLocation, NavLink } from 'react-router-dom';

const Header = () => {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const isAdmin = location.pathname.startsWith('/admin');
  const isPatient = location.pathname.startsWith('/patient-auth') || location.pathname.startsWith('/patient');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isMobile = window.innerWidth < 768;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
        
        * { 
          font-family: 'Poppins', -apple-system, sans-serif !important; 
        }
        
        .header-root {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 10000;
          height: 50px; /* Reduced from 70px */
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
          box-shadow: 0 2px 20px rgba(0, 0, 0, 0.08);
        }
        .header-scrolled {
          height: 45px; /* Reduced from 65px */
          background: rgba(255, 255, 255, 0.98);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.12);
        }
        
        .logo {
          position: absolute;
          left: 20px; /* Reduced padding */
          top: 50%;
          transform: translateY(-50%);
          font-size: 18px; /* Smaller logo */
          font-weight: 700;
          background: linear-gradient(135deg, #059669, #10b981);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-decoration: none;
          z-index: 10001;
        }
        .logo-scrolled {
          font-size: 17px;
        }
        
        .nav-right {
          position: absolute;
          right: 20px; /* Reduced padding */
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          align-items: center;
          gap: 4px; /* Reduced gap */
        }
        
        .nav-link {
          color:black;
          font-weight: 500;
          font-size: 13px; /* Smaller font */
          padding: 8px 14px; /* Smaller padding */
          text-decoration: none;
          border-radius: 8px; /* Smaller radius */
          transition: all 0.3s ease;
          position: relative;
          white-space: nowrap;
        }
        .nav-link:hover {
          color: #059669;
          background: rgba(5, 150, 105, 0.08);
          transform: translateY(-1px);
        }
        .nav-link-active {
          color: #059669 !important;
          font-weight: 600;
          background: rgba(5, 150, 105, 0.1);
        }
        
        .nav-underline {
          position: absolute;
          bottom: 1px;
          left: 50%;
          width: 0%;
          height: 1.5px; /* Thinner underline */
          background: linear-gradient(90deg, #10b981, #34d399);
          border-radius: 1px;
          transform: translateX(-50%);
          transition: width 0.3s ease;
        }
        .nav-underline-active {
          width: 100%;
        }
        
        .logout-btn {
          background: white;
          color: #dc2626;
          border: 1px solid #fecaca;
          padding: 6px 16px; /* Smaller padding */
          border-radius: 8px;
          font-weight: 500;
          font-size: 13px; /* Smaller font */
          cursor: pointer;
          transition: all 0.3s ease;
          white-space: nowrap;
        }
        .logout-btn:hover {
          background: #fef2f2;
          transform: translateY(-1px);
          box-shadow: 0 5px 15px rgba(220, 38, 38, 0.2);
        }
        
        .mobile-menu {
          position: absolute;
          top: 100%;
          left: 0;
          right: 0;
          background: white;
          border-top: 1px solid #e5e7eb;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
        }
        .mobile-nav-link {
          display: block;
          padding: 14px 20px; /* Slightly smaller */
          color: #374151;
          text-decoration: none;
          font-weight: 500;
          border-bottom: 1px solid #f3f4f6;
          transition: all 0.2s ease;
          font-size: 15px;
        }
        .mobile-nav-link:hover {
          color: #059669;
          background: rgba(5, 150, 105, 0.05);
          padding-left: 28px;
        }
        
        .hamburger {
          position: absolute;
          right: 20px;
          top: 50%;
          transform: translateY(-50%);
          color: #6b7280;
          padding: 6px; /* Smaller padding */
          border-radius: 6px;
          transition: all 0.2s ease;
          background: none;
          border: none;
          cursor: pointer;
        }
        .hamburger:hover {
          background: #f3f4f6;
          color: #374151;
        }
        
        @media (max-width: 768px) {
          .logo { left: 14px; font-size: 17px; }
          .nav-right, .hamburger { right: 14px; }
        }
      `}</style>

      <header className={`header-root ${isScrolled ? 'header-scrolled' : ''}`}>
        <div className="max-w-6xl mx-auto h-full px-4 lg:px-8 h-full relative">
          
          {/* Logo - LEFT Corner */}
          <Link to="/" className={`logo ${isScrolled ? 'logo-scrolled' : ''}`}>
            DietPro
          </Link>

          {/* Desktop Nav - RIGHT Corner */}
          {!isMobile && (
            <div className="nav-right">
              <NavLink to="/" className="nav-link">
                {({ isActive }) => (
                  <>
                    Home
                    <span className={`nav-underline ${isActive ? 'nav-underline-active' : ''}`}/>
                  </>
                )}
              </NavLink>

              <NavLink to="/about" className="nav-link">
                {({ isActive }) => (
                  <>
                    About
                    <span className={`nav-underline ${isActive ? 'nav-underline-active' : ''}`}/>
                  </>
                )}
              </NavLink>

              {!isAdmin && !isPatient && (
                <>
                  <NavLink to="/patient-auth" className="nav-link">
                    {({ isActive }) => (
                      <>
                        Patient
                        <span className={`nav-underline ${isActive ? 'nav-underline-active' : ''}`}/>
                      </>
                    )}
                  </NavLink>

                  <NavLink to="/admin/login" className="nav-link">
                    {({ isActive }) => (
                      <>
                        Admin
                        <span className={`nav-underline ${isActive ? 'nav-underline-active' : ''}`}/>
                      </>
                    )}
                  </NavLink>
                </>
              )}

              {(isAdmin || isPatient) && (
                <button 
                  onClick={() => {
                    localStorage.clear();
                    window.location.href = '/';
                  }}
                  className="logout-btn"
                >
                  Logout
                </button>
              )}
            </div>
          )}

          {/* Mobile Hamburger - RIGHT Corner */}
          {isMobile && (
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="hamburger"
            >
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/>
              </svg>
            </button>
          )}
        </div>

        {/* Mobile Menu */}
        {isMobile && isMobileMenuOpen && (
          <div className="mobile-menu">
            <nav className="py-2">
              <NavLink to="/" onClick={() => setIsMobileMenuOpen(false)} className="mobile-nav-link">
                Home
              </NavLink>

              <NavLink to="/about" onClick={() => setIsMobileMenuOpen(false)} className="mobile-nav-link">
                About
              </NavLink>

              {!isAdmin && !isPatient && (
                <>
                  <NavLink to="/patient-auth" onClick={() => setIsMobileMenuOpen(false)} className="mobile-nav-link">
                    Patient Portal
                  </NavLink>

                  <NavLink to="/admin/login" onClick={() => setIsMobileMenuOpen(false)} className="mobile-nav-link">
                    Admin Login
                  </NavLink>
                </>
              )}

              {(isAdmin || isPatient) && (
                <button 
                  onClick={() => {
                    localStorage.clear();
                    setIsMobileMenuOpen(false);
                    window.location.href = '/';
                  }}
                  className="logout-btn w-full text-left py-3 px-6 border-t border-gray-100 hover:bg-red-50"
                  style={{borderRadius: 0, borderTop: '1px solid #f3f4f6'}}
                >
                  Logout
                </button>
              )}
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;
