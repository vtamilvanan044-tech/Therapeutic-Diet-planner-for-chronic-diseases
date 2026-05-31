// src/components/LandingPage.js - BLACK + CLEAN PROFESSIONAL THEME (NO EMOJI)
import React from 'react';

const LandingPage = () => {
  return (
    <div className="landing-container">
      {/* HERO - ULTRA MODERN */}
      <section className="hero-section">
        <div className="hero-bg-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title ultra-title">Therapeutic Diet Planner</h1>
          <p className="hero-subtitle premium-subtitle">
            Achieve better health outcomes through personalized nutrition management
          </p>
          <div className="hero-features glass-features">
            <span className="feature-tag">Precision Nutrition</span>
            <span className="feature-tag">Proven Compliance</span>
            <span className="feature-tag">Real Results</span>
          </div>
          <p className="hero-desc elegant-desc">
            Transform chronic disease management with scientifically validated food recommendations. 
            Patients gain complete clarity on safe nutrition choices. Platform delivers measurable health improvements.
          </p>
        </div>
      </section>

      {/* PATIENT SYSTEM */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title cinematic-gradient">Patient Health Optimization</h2>
          <div className="features-grid compact-grid">
            {[
              { title: 'Disease-Specific Precision', desc: 'Instant access to scientifically validated safe food lists' },
              { title: 'Daily Compliance Mastery', desc: 'Simple logging system with immediate progress visualization' },
              { title: 'Personalized Portion Control', desc: 'Exact serving sizes optimized for disease severity levels' },
              
            ].map((feature, i) => (
              <div key={i} className="feature-card glass-card compact-card elevate-hover">
                <div className="feature-number diamond-number compact-number">{i+1}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADMIN SYSTEM */}
      <section className="admin-section">
        <div className="container">
          <h2 className="section-title cinematic-gradient">Healthcare Analytics Platform</h2>
          <div className="admin-grid compact-grid">
            {[
              { title: 'Patient Acquisition Intelligence', desc: 'Real-time registration trends and growth acceleration metrics' },
              { title: 'Disease Prevalence Analytics', desc: 'Comprehensive bar chart distribution across chronic conditions' },
              { title: 'Population Compliance', desc: 'Track adherence and monitor performance efficiently.' },
              
            ].map((feature, i) => (
              <div key={i} className="feature-card glass-card navy-card compact-card elevate-hover">
                <div className="feature-number diamond-number navy-number compact-number">{i+1}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNICAL STACK */}
      <section className="tech-section">
        <div className="container">
          <h2 className="section-title cinematic-gradient">Enterprise Architecture</h2>
          <div className="tech-grid compact-tech-grid">
            {[
              { 
                title: 'React Medical Portal', 
                desc: 'Production-grade responsive interface with offline capability',
                icon: 'PORTAL'
              },
              { 
                title: 'Spring Boot Enterprise', 
                desc: 'Military-grade security with scalable microservices architecture',
                icon: 'ENTERPRISE'
              },
              { 
                title: 'MySQL Health Data', 
                desc: 'ACID compliant medical records with full audit trail',
                icon: 'DATA'
              },
              { 
                title: 'Advanced Analytics', 
                desc: 'Real-time business intelligence with predictive modeling',
                icon: 'ANALYTICS'
              }
            ].map((tech, i) => (
              <div key={i} className="tech-card glass-card tech-glow compact-tech">
                <div className="tech-icon diamond-icon compact-icon">{tech.icon}</div>
                <h3>{tech.title}</h3>
                <p>{tech.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600;700;800;900&display=swap');
        
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
          font-family: 'Inter', sans-serif; 
          line-height: 1.6; 
          color: #e2e8f0;
          background: #0a0e17;
        }

        /* CLEAN DARK + BLUE THEME FROM SECOND VERSION */
        .landing-container {
          background: linear-gradient(180deg, #0a0e17 0%, #1a1f2e 50%, #0f1628 100%);
          min-height: 100vh;
        }

        .hero-section {
          min-height: 90vh;
          display: flex;
          align-items: center;
          padding: 100px 0 80px;
          position: relative;
          background: linear-gradient(135deg, #0a0e17 0%, #16213e 50%, #0f1628 100%);
        }

        .hero-bg-overlay {
          position: absolute;
          top: 0; left: 0; right: 0; bottom: 0;
          background: 
            linear-gradient(45deg, transparent 48%, rgba(30,58,138,0.05) 50%, transparent 52%),
            linear-gradient(-45deg, transparent 48%, rgba(30,58,138,0.05) 50%, transparent 52%);
          background-size: 20px 20px;
          animation: gridMove 20s linear infinite;
        }

        @keyframes gridMove {
          0% { transform: translateX(0) translateY(0); }
          100% { transform: translateX(-20px) translateY(-20px); }
        }

        .hero-content {
          max-width: 1100px;
          margin: 0 auto;
          padding: 0 30px;
          text-align: center;
          position: relative;
          z-index: 2;
        }

        .ultra-title {
          font-size: clamp(2.8rem, 6vw, 4.2rem);
          font-weight: 900;
          background: linear-gradient(135deg, #f1f5f9 0%, #e2e8f0 70%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          line-height: 1.1;
          margin-bottom: 1.8rem;
          letter-spacing: -0.02em;
        }

        .premium-subtitle {
          font-size: 1.25rem;
          color: #94a3b8;
          font-weight: 500;
          margin-bottom: 2.5rem;
          max-width: 700px;
          margin-left: auto;
          margin-right: auto;
        }

        .glass-features {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          justify-content: center;
          margin-bottom: 2.5rem;
        }

        .feature-tag {
          background: rgba(15,118,110,0.2);
          backdrop-filter: blur(20px);
          padding: 0.75rem 1.8rem;
          border-radius: 40px;
          font-size: 0.85rem;
          color: #2dd4bf;
          border: 1px solid rgba(20,184,166,0.4);
          font-weight: 600;
          letter-spacing: 0.3px;
          transition: all 0.4s cubic-bezier(0.4,0,0.2,1);
        }

        .feature-tag:hover {
          transform: translateY(-3px);
          border-color: #14b8a6;
          box-shadow: 0 15px 30px rgba(20,184,166,0.4);
          background: rgba(20,184,166,0.3);
        }

        .elegant-desc {
          font-size: 1.05rem;
          color: #cbd5e0;
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.75;
          padding: 0 15px;
          font-weight: 400;
        }

        /* SECTIONS - CLEAN DARK */
        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 30px;
        }

        .cinematic-gradient {
          font-size: clamp(1.8rem, 4vw, 2.8rem);
          font-weight: 800;
          text-align: center;
          color: #f8fafc;
          margin-bottom: 3.5rem;
          position: relative;
          letter-spacing: -0.01em;
        }

        .cinematic-gradient::after {
          content: '';
          position: absolute;
          bottom: -16px;
          left: 50%;
          transform: translateX(-50%);
          width: 80px;
          height: 4px;
          background: linear-gradient(90deg, #1e40af, #3b82f6);
          border-radius: 3px;
        }

        .features-section { 
          padding: 80px 0; 
          background: rgba(10,14,23,0.8); 
        }
        .admin-section { 
          padding: 80px 0; 
          background: rgba(26,32,44,0.7); 
        }
        .tech-section { 
          padding: 80px 0; 
          background: rgba(15,23,42,0.9); 
        }

        /* GRIDS */
        .compact-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 2rem;
        }

        .compact-tech-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2rem;
        }

        /* CLEAN GLASS CARDS */
        .glass-card {
          background: rgba(15,23,42,0.9);
          backdrop-filter: blur(16px);
          border: 1px solid rgba(37,99,235,0.2);
          border-radius: 20px;
          padding: 2.2rem 2rem;
          text-align: center;
          height: 100%;
          transition: all 0.4s cubic-bezier(0.34,1.56,0.64,1);
        }

        .compact-card { padding: 2rem 1.8rem !important; }

        .elevate-hover:hover {
          transform: translateY(-12px) scale(1.01);
          border-color: rgba(59,130,246,0.5);
          box-shadow: 0 30px 60px rgba(30,58,138,0.4);
          background: rgba(15,23,42,0.95);
        }

        /* ADMIN CARDS */
        .navy-card { 
          border-color: rgba(15,118,110,0.3);
          background: rgba(15,23,42,0.95);
        }
        .navy-card:hover {
          border-color: rgba(20,184,166,0.5);
          box-shadow: 0 30px 60px rgba(15,118,110,0.4);
        }

        /* NUMBER ICONS */
        .diamond-number, .diamond-icon {
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #1e40af, #1d4ed8);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 18px;
          margin: 0 auto 1.5rem;
          box-shadow: 0 12px 25px rgba(30,58,138,0.4);
        }

        .compact-number { 
          width: 52px !important; 
          height: 52px !important; 
          font-size: 16px !important; 
        }
        .navy-number {
          background: linear-gradient(135deg, #0f766e, #115e59);
        }

        .diamond-icon {
          font-size: 2rem;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .compact-icon { 
          width: 56px !important; 
          height: 56px !important; 
          font-size: 1.6rem !important; 
        }

        /* TYPOGRAPHY */
        .glass-card h3 {
          font-size: 1.25rem;
          font-weight: 600;
          color: #f8fafc;
          margin-bottom: 1rem;
        }

        .glass-card p {
          color: #94a3b8;
          font-size: 0.95rem;
          line-height: 1.7;
        }

        /* RESPONSIVE */
        @media (max-width: 768px) {
          .ultra-title { font-size: 3rem; }
          .premium-subtitle { font-size: 1.1rem; }
          .glass-features { flex-direction: column; align-items: center; gap: 0.8rem; }
          .compact-grid, .compact-tech-grid { grid-template-columns: 1fr; gap: 2rem; }
        }
      `}</style>
    </div>
  );
};

export default LandingPage;
