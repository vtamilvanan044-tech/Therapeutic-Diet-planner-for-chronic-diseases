// src/components/common/Notification.js
import React, { useState, useEffect } from 'react';

const Notification = () => {
  const [notifications, setNotifications] = useState([]);
  const [showBell, setShowBell] = useState(false);

  useEffect(() => {
    // Simulate 9AM SMS notifications
    const interval = setInterval(() => {
      const now = new Date();
      if (now.getHours() === 9 && now.getMinutes() === 0) {
        addNotification('Good morning! Breakfast log pannunga da! 🥐');
      }
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, []);

  const addNotification = (message) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, time: new Date() }]);
    setShowBell(true);
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    if (notifications.length === 1) setShowBell(false);
  };

  return (
    <>
      {/* NOTIFICATION BELL - Header la already irukku */}
      
      {/* NOTIFICATION PANEL */}
      {notifications.map(notif => (
        <div key={notif.id} style={{
          position: 'fixed',
          top: '120px',
          right: '20px',
          background: 'linear-gradient(135deg, #28a745, #20c997)',
          color: 'white',
          padding: '20px 25px',
          borderRadius: '15px',
          boxShadow: '0 15px 35px rgba(40, 167, 69, 0.4)',
          maxWidth: '350px',
          zIndex: 1001,
          animation: 'slideInRight 0.4s ease-out'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h4 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>
                🔔 New Notification
              </h4>
              <p style={{ margin: 0, fontSize: '14px' }}>{notif.message}</p>
              <small style={{ opacity: 0.9 }}>
                {notif.time.toLocaleTimeString('en-IN')}
              </small>
            </div>
            <button
              onClick={() => removeNotification(notif.id)}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '20px',
                cursor: 'pointer',
                color: 'white',
                opacity: 0.7,
                padding: 0,
                marginLeft: '10px'
              }}
            >
              ×
            </button>
          </div>
        </div>
      ))}
    </>
  );
};

export default Notification;
