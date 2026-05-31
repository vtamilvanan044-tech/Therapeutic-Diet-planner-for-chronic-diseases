import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Feedback = ({ patientId, patientName }) => {
  const [feedbackText, setFeedbackText] = useState('');
  const [loading, setLoading] = useState(false);
  const [sentFeedbacks, setSentFeedbacks] = useState([]);

  useEffect(() => {
    if (patientId) {
      loadFeedbacks();
    }
  }, [patientId]);

  const loadFeedbacks = async () => {
    try {
      const res = await axios.get(`/api/patient/${patientId}/feedbacks`);
      setSentFeedbacks(res.data.feedbacks || []);
    } catch (error) {
      console.log('No previous feedbacks');
    }
  };

  const sendFeedback = async () => {
    if (!patientId || !feedbackText.trim()) {
      alert('Feedback text missing!');
      return;
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      
      const response = await axios.post(
        `/api/patient/${patientId}/feedback`,
        {
          patientName: patientName || "Patient",
          message: feedbackText.trim()
        }, 
        {
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          }
        }
      );
      
      console.log('✅ SAVED:', response.data);
      alert('✅ Feedback sent to admin!');
      
      loadFeedbacks();
      setFeedbackText('');
      
    } catch (error) {
      console.error('❌ FULL ERROR:', error.response?.data);
      alert(`❌ Error: ${error.response?.data?.message || error.message || 'Backend check pannu'}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

        .container {
          min-height: 100vh;
          background: linear-gradient(135deg, #000000 0%, #1e1b4b 40%, #1e3a8a 100%);
          padding: 2rem 1rem;
          font-family: 'Inter', sans-serif;
          color: #e2e8f0;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .card {
          background: #0f0f17;
          backdrop-filter: blur(20px);
          border-radius: 20px;
          border: 1px solid #1e3a8a;
          padding: 2.25rem;
          max-width: 600px;
          width: 100%;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
          margin-bottom: 2rem;
        }

        .title {
          font-size: 1.875rem;
          font-weight: 800;
          background: linear-gradient(135deg, #60a5fa, #a5b4fc);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          text-align: center;
          margin-bottom: 0.75rem;
          letter-spacing: -0.025em;
        }

        .subtitle {
          text-align: center;
          color: #94a3b8;
          font-size: 1rem;
          font-weight: 500;
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .textarea-container {
          position: relative;
          margin-bottom: 1.75rem;
        }

        .feedback-textarea {
          width: 100%;
          min-height: 140px;
          padding: 1.5rem 1.75rem;
          border: 2px solid #1e3a8a;
          border-radius: 16px;
          font-size: 1rem;
          font-weight: 500;
          line-height: 1.6;
          resize: vertical;
          background: #1e1b4b;
          color: #e2e8f0;
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
          font-family: inherit;
        }

        .feedback-textarea:focus {
          outline: none;
          border-color: #60a5fa;
          box-shadow: 0 0 0 4px rgba(96, 165, 250, 0.2);
          background: #252540;
        }

        .feedback-textarea::placeholder {
          color: #64748b;
        }

        .char-count {
          position: absolute;
          right: 1.25rem;
          bottom: 1.25rem;
          color: #94a3b8;
          font-size: 0.875rem;
          font-weight: 500;
        }

        .send-button {
          width: 100%;
          height: 56px;
          background: linear-gradient(135deg, #3b82f6, #1e40af);
          color: white;
          border: 2px solid #1e40af;
          border-radius: 16px;
          font-size: 1.125rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 10px 25px rgba(59, 130, 246, 0.4);
        }

        .send-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 15px 35px rgba(59, 130, 246, 0.5);
          border-color: #60a5fa;
        }

        .send-button:active:not(:disabled) {
          transform: translateY(0);
        }

        .send-button:disabled {
          background: #334155;
          border-color: #475569;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }

        .spinner {
          width: 22px;
          height: 22px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top: 2px solid white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
          margin-right: 0.75rem;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .recent-section {
          max-width: 800px;
          width: 100%;
        }

        .recent-title {
          font-size: 1.5rem;
          font-weight: 700;
          color: #e2e8f0;
          background: linear-gradient(135deg, #60a5fa, #a5b4fc);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .feedback-item {
          background: #1a1a2e;
          border-radius: 16px;
          padding: 1.5rem;
          margin-bottom: 1.25rem;
          border: 1px solid #2a2a44;
          border-left: 4px solid #3b82f6;
          transition: all 0.3s ease;
        }

        .feedback-item:hover {
          border-color: #60a5fa;
          box-shadow: 0 10px 30px rgba(96, 165, 250, 0.2);
          transform: translateY(-1px);
        }

        .feedback-content {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
        }

        .feedback-message {
          flex: 1;
          font-size: 1rem;
          line-height: 1.6;
          color: #e2e8f0;
        }

        .feedback-meta {
          min-width: 140px;
          text-align: right;
        }

        .feedback-date {
          color: #94a3b8;
          font-size: 0.875rem;
          margin-bottom: 0.5rem;
        }

        .feedback-status {
          padding: 0.5rem 1rem;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 700;
          text-transform: uppercase;
          border: 1px solid transparent;
        }

        .status-replied {
          background: rgba(16, 185, 129, 0.2);
          color: #10b981;
          border-color: #10b981;
        }

        .status-waiting {
          background: rgba(245, 158, 11, 0.2);
          color: #f59e0b;
          border-color: #f59e0b;
        }

        .doctor-reply {
          margin-top: 1rem;
          padding: 1.25rem;
          background: rgba(59, 130, 246, 0.15);
          border-radius: 12px;
          border-left: 4px solid #60a5fa;
        }

        .doctor-reply strong {
          color: #60a5fa;
          font-weight: 600;
        }

        @media (max-width: 640px) {
          .container {
            padding: 1.5rem 1rem;
          }
          
          .card {
            padding: 2rem 1.5rem;
            margin-bottom: 1.5rem;
          }
          
          .feedback-content {
            flex-direction: column;
            align-items: flex-start;
          }
          
          .feedback-meta {
            align-self: flex-end;
          }
          
          .title {
            font-size: 1.5rem;
          }
        }
      `}</style>

      <div className="container">
        <div className="card">
          <h1 className="title"> Send Feedback</h1>
          <p className="subtitle">Share your diet experience or app suggestions with your doctor</p>
          
          <div className="textarea-container">
            <textarea
              className="feedback-textarea"
              value={feedbackText}
              onChange={(e) => setFeedbackText(e.target.value)}
              placeholder="How's your diet plan working? Any app suggestions? Health concerns?..."
              maxLength="500"
            />
            <div className="char-count">
              {feedbackText.length}/500
            </div>
          </div>

          <button
            className="send-button"
            onClick={sendFeedback}
            disabled={loading || !feedbackText.trim() || !patientId}
          >
            {loading ? (
              <>
                <div className="spinner"></div>
                Sending...
              </>
            ) : (
              ` Send Feedback (${patientName || 'Patient'})`
            )}
          </button>
        </div>

        {sentFeedbacks.length > 0 && (
          <div className="recent-section">
            <h2 className="recent-title">
              📋 Recent Feedbacks 
              <span style={{fontSize: '1rem', color: '#94a3b8'}}>({sentFeedbacks.length})</span>
            </h2>
            <div style={{display: 'flex', flexDirection: 'column', gap: '1.25rem'}}>
              {sentFeedbacks.slice(0, 5).map(fb => (
                <div key={fb.id} className="feedback-item">
                  <div className="feedback-content">
                    <div className="feedback-message">
                      {fb.message}
                      {fb.reply && (
                        <div className="doctor-reply">
                          👨‍⚕️ <strong>Doctor Reply:</strong> {fb.reply}
                        </div>
                      )}
                    </div>
                    <div className="feedback-meta">
                      <div className="feedback-date">
                        {new Date(fb.date || fb.createdAt).toLocaleString('en-IN')}
                      </div>
                      <div className={`feedback-status ${fb.replied ? 'status-replied' : 'status-waiting'}`}>
                        {fb.replied ? '✅ Replied' : '⏳ Waiting'}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Feedback;