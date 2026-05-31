// src/components/Admin/AdminDashboard.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AnalyticsDashboard from './AnalyticsDashboard';
import FeedbackReply from './FeedbackReply';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('analytics');
  const [patients, setPatients] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login', { replace: true });
      return;
    }
  }, [navigate]);

  const tabs = [
    { key: 'analytics', name: 'Analytics', component: AnalyticsDashboard },
    { key: 'feedback', name: 'Feedback Reply', component: FeedbackReply }
  ];

  const ActiveComponent = tabs.find(tab => tab.key === activeTab)?.component;

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin/login', { replace: true });
  };

  const colors = {
    bg: '#0a0f1c',
    bgSecondary: '#0f172a',
    panel: '#111827',
    panelLight: '#1a2332',
    border: '#1e293b',
    borderSoft: '#334155',
    text: '#e2e8f0',
    muted: '#94a3b8',
    accent: '#3b82f6',
    accentDark: '#1d4ed8',
    accentSoft: '#172554',
    danger: '#ef4444',
    dangerDark: '#dc2626',
    shadow: '0 10px 30px rgba(0,0,0,0.35)'
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #050814 0%, #0a0f1c 45%, #0f172a 100%)',
        padding: '24px',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      }}
    >
      <div
        style={{
          maxWidth: '1600px',
          margin: '0 auto'
        }}
      >
        {/* Header */}
        <div
          style={{
            background: 'linear-gradient(135deg, #111827 0%, #0f172a 100%)',
            border: `1px solid ${colors.border}`,
            borderRadius: '18px',
            padding: '24px 32px',
            boxShadow: colors.shadow,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '24px'
          }}
        >
          <div>
            <h1
              style={{
                fontSize: '30px',
                fontWeight: '700',
                color: colors.text,
                margin: '0 0 8px 0',
                letterSpacing: '0.3px'
              }}
            >
              Admin Dashboard
            </h1>
            <p
              style={{
                color: colors.muted,
                fontSize: '15px',
                margin: 0
              }}
            >
              Analytics & Feedback Management
            </p>
          </div>

          <button
            onClick={handleLogout}
            style={{
              background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
              color: '#ffffff',
              border: 'none',
              padding: '12px 20px',
              borderRadius: '10px',
              fontWeight: '600',
              cursor: 'pointer',
              fontSize: '14px',
              transition: 'all 0.25s ease',
              boxShadow: '0 8px 20px rgba(239,68,68,0.25)'
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 12px 24px rgba(239,68,68,0.35)';
              e.target.style.background = 'linear-gradient(135deg, #f87171 0%, #dc2626 100%)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = '0 8px 20px rgba(239,68,68,0.25)';
              e.target.style.background = 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)';
            }}
          >
            Logout
          </button>
        </div>

        {/* Navigation Tabs */}
        <div
          style={{
            background: 'rgba(15, 23, 42, 0.9)',
            border: `1px solid ${colors.border}`,
            borderRadius: '16px',
            padding: '8px',
            boxShadow: colors.shadow,
            display: 'flex',
            gap: '10px',
            marginBottom: '24px'
          }}
        >
          {tabs.map(({ key, name }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              style={{
                flex: 1,
                border: `1px solid ${activeTab === key ? colors.accent : 'transparent'}`,
                padding: '15px 20px',
                fontSize: '15px',
                fontWeight: '600',
                color: activeTab === key ? '#ffffff' : colors.muted,
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                borderRadius: '12px',
                background:
                  activeTab === key
                    ? 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)'
                    : 'transparent',
                boxShadow:
                  activeTab === key
                    ? '0 8px 20px rgba(37,99,235,0.35)'
                    : 'none'
              }}
              onMouseOver={(e) => {
                if (activeTab !== key) {
                  e.target.style.background = '#162033';
                  e.target.style.color = '#e2e8f0';
                  e.target.style.border = `1px solid ${colors.borderSoft}`;
                }
              }}
              onMouseOut={(e) => {
                if (activeTab !== key) {
                  e.target.style.background = 'transparent';
                  e.target.style.color = colors.muted;
                  e.target.style.border = '1px solid transparent';
                }
              }}
            >
              {name}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div
          style={{
            background: 'linear-gradient(180deg, #111827 0%, #0f172a 100%)',
            borderRadius: '18px',
            boxShadow: colors.shadow,
            border: `1px solid ${colors.border}`,
            overflow: 'hidden',
            minHeight: '600px'
          }}
        >
          {ActiveComponent ? (
            <div style={{ padding: '32px', color: colors.text }}>
              <ActiveComponent patients={patients} setPatients={setPatients} />
            </div>
          ) : (
            <div
              style={{
                textAlign: 'center',
                padding: '64px 32px',
                color: colors.muted,
                fontSize: '16px'
              }}
            >
              Please select Analytics or Feedback to continue.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;