// src/components/Profile.js - PERFECT SIMPLE DESIGN
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Profile = ({ patientData }) => {
  const profile = patientData;
  const [notifications, setNotifications] = useState({ unreadCount: 0 });

  useEffect(() => {
    if (profile?.id) checkDoctorReplies();
  }, [profile?.id]);

  const checkDoctorReplies = async () => {
    try {
      const res = await axios.get(`/api/patient/${profile.id}/notifications`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      setNotifications(res.data);
      if (res.data.unreadCount > 0) {
        alert(`📋 ${res.data.unreadCount} new doctor replies`);
      }
    } catch (error) {}
  };

  // Capitalize first letter of name
  const capitalizeName = (name) => {
    if (!name) return '';
    return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
  };

  if (!profile) {
    return (
      <div className="empty">
        <div className="empty-card">
          <h1>No Profile</h1>
          <p>Please complete registration</p>
        </div>
      </div>
    );
  }

  const bmi = profile.height && profile.weight 
    ? ((profile.weight / ((profile.height/100) ** 2)).toFixed(1))
    : null;

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          background: linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 100%);
          min-height: 100vh;
          color: #f8fafc;
          padding: 2rem 1rem;
        }

        .header {
          text-align: center;
          background: rgba(15, 23, 42, 0.9);
          backdrop-filter: blur(20px);
          border-radius: 20px;
          padding: 2rem;
          margin-bottom: 2rem;
          border: 1px solid rgba(59, 130, 246, 0.3);
        }

        .title {
          font-size: 2rem;
          font-weight: 700;
          background: linear-gradient(135deg, #60a5fa, #93c5fd);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 1rem;
        }

        .id {
          background: rgba(16, 185, 129, 0.2);
          color: #10b981;
          padding: 0.75rem 1.5rem;
          border-radius: 25px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          border: 1px solid rgba(16, 185, 129, 0.3);
          font-size: 1rem;
        }

        .main {
          max-width: 1000px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 2rem;
        }

        .profile {
          background: rgba(15, 23, 42, 0.9);
          backdrop-filter: blur(20px);
          border-radius: 20px;
          padding: 2rem;
          border: 1px solid rgba(59, 130, 246, 0.2);
        }

        .profile-top {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          margin-bottom: 2rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid rgba(59, 130, 246, 0.2);
        }

        .avatar {
          width: 70px;
          height: 70px;
          background: linear-gradient(135deg, #10b981, #059669);
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          flex-shrink: 0;
        }

        .name {
          font-size: 1.75rem;
          font-weight: 700;
          color: #f8fafc;
          margin-bottom: 0.25rem;
          text-transform: capitalize;
        }

        .info {
          display: flex;
          gap: 1rem;
          color: #94a3b8;
          font-size: 0.95rem;
          font-weight: 500;
          flex-wrap: wrap;
        }

        .details {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 1rem;
        }

        .detail {
          padding: 1.25rem;
          background: rgba(30, 41, 59, 0.6);
          border-radius: 12px;
          border: 1px solid rgba(59, 130, 246, 0.2);
        }

        .label {
          color: #94a3b8;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.25rem;
        }

        .value {
          font-size: 1.25rem;
          font-weight: 700;
          color: #f8fafc;
        }

        .sidebar {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .bmi {
          background: rgba(15, 23, 42, 0.9);
          backdrop-filter: blur(20px);
          border-radius: 20px;
          padding: 1.75rem;
          text-align: center;
          border: 2px solid ${bmi ? (bmi < 18.5 ? '#60a5fa20' : bmi < 25 ? '#10b98120' : bmi < 30 ? '#f59e0b20' : '#ef444420') : '#3b82f620'};
        }

        .bmi-title {
          color: #94a3b8;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.75rem;
        }

        .bmi-num {
          font-size: 2.75rem;
          font-weight: 800;
          line-height: 1;
          margin-bottom: 0.25rem;
          color: ${bmi ? (bmi < 18.5 ? '#60a5fa' : bmi < 25 ? '#10b981' : bmi < 30 ? '#f59e0b' : '#ef4444') : '#60a5fa'};
        }

        .bmi-bar {
          height: 6px;
          background: rgba(148, 163, 184, 0.3);
          border-radius: 3px;
          overflow: hidden;
          margin: 1rem 0;
        }

        .bmi-fill {
          height: 100%;
          background: ${bmi ? (bmi < 18.5 ? '#60a5fa' : bmi < 25 ? '#10b981' : bmi < 30 ? '#f59e0b' : '#ef4444') : '#60a5fa'};
          border-radius: 3px;
          width: ${bmi ? Math.min((parseFloat(bmi) / 40) * 100, 100) : 0}%;
          transition: width 0.8s ease;
        }

        .bmi-status {
          font-size: 1rem;
          font-weight: 700;
          color: ${bmi ? (bmi < 18.5 ? '#60a5fa' : bmi < 25 ? '#10b981' : bmi < 30 ? '#f59e0b' : '#ef4444') : '#60a5fa'};
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }

        .status {
          background: rgba(16, 185, 129, 0.2);
          border: 2px solid rgba(16, 185, 129, 0.4);
          border-radius: 20px;
          padding: 1.75rem;
          text-align: center;
        }

        .status-icon {
          width: 56px;
          height: 56px;
          background: linear-gradient(135deg, #10b981, #059669);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          color: white;
          margin: 0 auto 0.75rem;
          font-weight: 700;
        }

        .status-title {
          font-size: 1.125rem;
          font-weight: 700;
          color: #059669;
          margin-bottom: 0.25rem;
        }

        .status-text {
          color: #059669;
          font-size: 0.9rem;
        }

        .empty {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .empty-card {
          background: rgba(15, 23, 42, 0.95);
          backdrop-filter: blur(20px);
          border-radius: 20px;
          padding: 3rem 2rem;
          text-align: center;
          border: 1px solid rgba(59, 130, 246, 0.3);
          max-width: 350px;
          width: 100%;
        }

        .empty-card h1 {
          font-size: 1.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, #60a5fa, #93c5fd);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 0.5rem;
        }

        .empty-card p {
          color: #cbd5e1;
          font-size: 1rem;
        }

        @media (max-width: 768px) {
          .main {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          
          body {
            padding: 1.5rem 1rem;
          }
        }
      `}</style>

      <div className={profile ? 'header' : null}>
        {profile && (
          <>
            <h1 className="title">Patient Profile</h1>
            <div className="id">
              <div style={{width: '8px', height: '8px', background: '#10b981', borderRadius: '50%'}}></div>
              ID: {profile.id}
            </div>
          </>
        )}
      </div>

      {profile ? (
        <div className="main">
          <div className="profile">
            <div className="profile-top">
              <div className="avatar">👤</div>
              <div>
                <div className="name">{capitalizeName(profile.name)}</div>
                <div className="info">
                  <span>● Active</span>
                  <span>{profile.age} yrs</span>
                  <span>{profile.gender}</span>
                </div>
              </div>
            </div>

            <div className="details">
              <div className="detail">
                <div className="label">Phone</div>
                <div className="value">{profile.phone}</div>
              </div>
              <div className="detail">
                <div className="label">Height</div>
                <div className="value">{profile.height}cm</div>
              </div>
              <div className="detail">
                <div className="label">Weight</div>
                <div className="value">{profile.weight}kg</div>
              </div>
            </div>
          </div>

          <div className="sidebar">
            {bmi && (
              <div className="bmi">
                <div className="bmi-title">BMI</div>
                <div className="bmi-num">{bmi}</div>
                <div className="bmi-bar">
                  <div className="bmi-fill"></div>
                </div>
                <div className="bmi-status">
                  {bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal' : bmi < 30 ? 'Overweight' : 'Obese'}
                </div>
              </div>
            )}
            <div className="status">
              <div className="status-icon">✓</div>
              <div className="status-title">Ready</div>
              <div className="status-text">Diet planning active</div>
            </div>
          </div>
        </div>
      ) : (
        <div className="empty">
          <div className="empty-card">
            <h1>No Profile</h1>
            <p>Please complete registration</p>
          </div>
        </div>
      )}
    </>
  );
};

export default Profile;