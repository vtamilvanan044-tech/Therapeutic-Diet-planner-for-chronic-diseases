// src/components/Admin/FeedbackReply.js - Full dark navy theme
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const FeedbackReply = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [replyTexts, setReplyTexts] = useState({});

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:8080/api/admin/feedbacks');
      setFeedbacks(response.data.data || []);
    } catch (error) {
      console.error('Feedback fetch error:', error);
      setFeedbacks([]);
    } finally {
      setLoading(false);
    }
  };

  const handleReply = async (feedbackId) => {
    const replyText = replyTexts[feedbackId];
    
    if (!replyText?.trim()) {
      alert('Reply type pannunga da!');
      return;
    }

    try {
      const response = await axios.post('http://localhost:8080/api/admin/feedback-reply', {
        feedbackId: feedbackId,
        reply: replyText
      });

      setFeedbacks(prev => prev.map(fb => 
        fb.id === feedbackId
          ? { 
              ...fb, 
              replied: true, 
              reply: replyText, 
              replyDate: new Date().toISOString()
            }
          : fb
      ));

      setReplyTexts(prev => {
        const newState = { ...prev };
        delete newState[feedbackId];
        return newState;
      });

      alert('✅ Reply sent to patient!');
    } catch (error) {
      console.error('Reply error:', error);
      alert('❌ Reply send pannala!');
    }
  };

  const updateReplyText = (feedbackId, text) => {
    setReplyTexts(prev => ({
      ...prev,
      [feedbackId]: text
    }));
  };

  if (loading) {
    return (
      <>
        <GlobalStyles />
        <div className="feedback-container">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <h2 className="loading-title">Loading feedbacks...</h2>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <GlobalStyles />
      <div className="feedback-container">
        {/* Header */}
        <div className="header-card">
          <h1 className="header-title">Patient Feedbacks</h1>
          <div className="header-stats">
            <span className="stats-badge unread">
              {feedbacks.filter(fb => !fb.replied).length} Unread
            </span>
            <span className="stats-badge total">
              {feedbacks.length} Total
            </span>
          </div>
        </div>

        {/* Empty State */}
        {feedbacks.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📭</div>
            <h3 className="empty-title">No patient feedbacks yet</h3>
            <p className="empty-subtitle">Patient feedbacks will appear here</p>
          </div>
        ) : (
          /* Feedback List */
          <div className="feedback-list">
            {feedbacks.map((feedback) => (
              <div key={feedback.id} className={`feedback-card ${feedback.replied ? 'replied' : 'unread'}`}>
                {/* Header */}
                <div className="feedback-header">
                  <div className="patient-info">
                    <h3 className="patient-name">{feedback.patientName}</h3>
                    <div className="patient-id">ID: {feedback.patientId}</div>
                  </div>
                  
                  <div className="feedback-meta">
                    <div className="feedback-date">
                      {feedback.date ? new Date(feedback.date).toLocaleString('en-IN') : 'Just now'}
                    </div>
                    {feedback.replyDate && (
                      <div className="reply-date">
                        Replied: {new Date(feedback.replyDate).toLocaleTimeString('en-IN')}
                      </div>
                    )}
                  </div>
                </div>

                {/* Feedback Message */}
                <div className="feedback-message">
                  <p>"{feedback.message}"</p>
                </div>

                {/* Reply Section */}
                {feedback.replied ? (
                  <div className="reply-section replied">
                    <div className="reply-header">✅ Reply Sent</div>
                    <div className="reply-content">
                      "{feedback.reply}"
                    </div>
                  </div>
                ) : (
                  <div className="reply-section active">
                    <input
                      type="text"
                      placeholder={`Type reply for ${feedback.patientName}...`}
                      value={replyTexts[feedback.id] || ''}
                      onChange={(e) => updateReplyText(feedback.id, e.target.value)}
                      className="reply-input"
                    />
                    <button
                      onClick={() => handleReply(feedback.id)}
                      disabled={!replyTexts[feedback.id]?.trim()}
                      className={`reply-button ${replyTexts[feedback.id]?.trim() ? 'active' : ''}`}
                    >
                      Send Reply
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

const GlobalStyles = () => (
  <style jsx global>{`
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    .feedback-container {
      min-height: 100vh;
      background: linear-gradient(135deg, #020617 0%, #0f172a 45%, #111827 100%);
      padding: 24px;
      font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
      color: #e2e8f0;
    }

    /* Header */
    .header-card {
      background: linear-gradient(180deg, rgba(15, 23, 42, 0.95) 0%, rgba(17, 24, 39, 0.95) 100%);
      border: 1px solid #1e293b;
      border-radius: 20px;
      padding: 32px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
      margin-bottom: 28px;
      text-align: center;
    }

    .header-title {
      font-size: 2.2rem;
      font-weight: 800;
      color: #f8fafc;
      margin-bottom: 12px;
      letter-spacing: 0.5px;
    }

    .header-stats {
      display: flex;
      gap: 12px;
      justify-content: center;
      flex-wrap: wrap;
    }

    .stats-badge {
      background: linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%);
      color: white;
      padding: 10px 20px;
      border-radius: 25px;
      font-weight: 700;
      font-size: 0.95rem;
      box-shadow: 0 8px 20px rgba(37, 99, 235, 0.25);
    }

    .stats-badge.total {
      background: linear-gradient(135deg, #64748b 0%, #475569 100%);
    }

    /* Empty State */
    .empty-state {
      background: linear-gradient(180deg, #111827 0%, #0f172a 100%);
      border: 2px dashed #334155;
      border-radius: 20px;
      padding: 60px 40px;
      text-align: center;
      color: #94a3b8;
    }

    .empty-icon {
      font-size: 4rem;
      margin-bottom: 20px;
      opacity: 0.7;
    }

    .empty-title {
      font-size: 1.5rem;
      font-weight: 700;
      color: #e2e8f0;
      margin-bottom: 8px;
    }

    .empty-subtitle {
      font-size: 1.1rem;
      opacity: 0.8;
    }

    /* Feedback List */
    .feedback-list {
      max-height: 70vh;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 20px;
      padding-right: 12px;
    }

    .feedback-list::-webkit-scrollbar {
      width: 8px;
    }

    .feedback-list::-webkit-scrollbar-track {
      background: #0f172a;
      border-radius: 10px;
    }

    .feedback-list::-webkit-scrollbar-thumb {
      background: #334155;
      border-radius: 10px;
    }

    /* Feedback Card */
    .feedback-card {
      background: linear-gradient(135deg, rgba(17, 24, 39, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%);
      border: 1px solid #1e293b;
      border-radius: 20px;
      padding: 28px;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
      transition: all 0.3s ease;
    }

    .feedback-card.unread {
      border-left: 5px solid #f59e0b;
      animation: pulse-unread 2s infinite;
    }

    .feedback-card.replied {
      border-left: 5px solid #10b981;
    }

    @keyframes pulse-unread {
      0%, 100% { box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35); }
      50% { box-shadow: 0 12px 32px rgba(245, 158, 11, 0.25); }
    }

    /* Header */
    .feedback-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
      padding-bottom: 20px;
      border-bottom: 1px solid #1e293b;
    }

    .patient-info h3 {
      color: #f8fafc;
      font-size: 1.4rem;
      font-weight: 800;
      margin-bottom: 8px;
    }

    .patient-id {
      color: #94a3b8;
      font-size: 0.95rem;
      font-weight: 600;
      background: rgba(59, 130, 246, 0.15);
      padding: 6px 12px;
      border-radius: 20px;
      display: inline-block;
    }

    .feedback-meta {
      text-align: right;
    }

    .feedback-date {
      color: #cbd5e1;
      font-size: 0.9rem;
      font-weight: 600;
      padding: 8px 16px;
      background: rgba(148, 163, 184, 0.15);
      border-radius: 20px;
      margin-bottom: 6px;
    }

    .reply-date {
      font-size: 0.85rem;
      color: #10b981;
      font-weight: 700;
    }

    /* Message */
    .feedback-message {
      background: rgba(15, 23, 42, 0.8);
      border-left: 4px solid #3b82f6;
      padding: 24px;
      border-radius: 16px;
      margin-bottom: 28px;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
    }

    .feedback-message p {
      margin: 0;
      color: #e2e8f0;
      font-size: 1.05rem;
      line-height: 1.7;
      font-style: italic;
    }

    /* Reply Section */
    .reply-section {
      display: flex;
      gap: 16px;
      align-items: end;
      flex-wrap: wrap;
    }

    .reply-input {
      flex: 1;
      min-width: 350px;
      padding: 18px 24px;
      background: rgba(17, 24, 39, 0.8);
      border: 2px solid #334155;
      border-radius: 16px;
      color: #e2e8f0;
      font-size: 1rem;
      outline: none;
      transition: all 0.3s ease;
    }

    .reply-input:focus {
      border-color: #3b82f6;
      box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.15);
      background: rgba(17, 24, 39, 0.95);
    }

    .reply-input::placeholder {
      color: #64748b;
    }

    .reply-button {
      padding: 18px 32px;
      background: #334155;
      color: #94a3b8;
      border: none;
      border-radius: 16px;
      font-size: 1rem;
      font-weight: 700;
      cursor: not-allowed;
      transition: all 0.3s ease;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
    }

    .reply-button.active {
      background: linear-gradient(135deg, #10b981 0%, #059669 100%);
      color: white;
      cursor: pointer;
      box-shadow: 0 8px 24px rgba(16, 185, 129, 0.3);
    }

    .reply-button.active:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 28px rgba(16, 185, 129, 0.4);
    }

    /* Replied State */
    .reply-section.replied {
      background: rgba(16, 185, 129, 0.1);
      border: 1px solid rgba(16, 185, 129, 0.3);
      border-radius: 16px;
      padding: 24px;
    }

    .reply-header {
      color: #10b981;
      font-size: 1rem;
      font-weight: 700;
      margin-bottom: 12px;
    }

    .reply-content {
      background: rgba(16, 185, 129, 0.15);
      color: #e2e8f0;
      padding: 20px;
      border-radius: 12px;
      border-left: 4px solid #10b981;
      font-size: 1rem;
      font-style: italic;
      line-height: 1.6;
    }

    /* Loading */
    .loading-container {
      min-height: 400px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      color: #94a3b8;
    }

    .loading-spinner {
      width: 56px;
      height: 56px;
      border: 4px solid rgba(148, 163, 184, 0.25);
      border-top-color: #3b82f6;
      border-radius: 50%;
      animation: spin 0.9s linear infinite;
      margin-bottom: 24px;
    }

    .loading-title {
      font-size: 1.3rem;
      font-weight: 600;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .feedback-container {
        padding: 16px;
      }

      .header-card {
        padding: 24px 20px;
      }

      .header-title {
        font-size: 1.8rem;
      }

      .feedback-card {
        padding: 24px 20px;
      }

      .reply-section {
        flex-direction: column;
      }

      .reply-input {
        min-width: 100%;
      }

      .feedback-header {
        flex-direction: column;
        gap: 16px;
        align-items: stretch;
      }

      .feedback-meta {
        text-align: left;
      }
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  `}</style>
);

export default FeedbackReply;