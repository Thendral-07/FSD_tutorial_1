import React from 'react';
import { Mail, Phone, Calendar } from 'lucide-react';

const FeedbackList = ({ feedbacks }) => {
  if (feedbacks.length === 0) {
    return (
      <div className="empty-state">
        <p>No feedback submitted yet. Be the first to share your thoughts!</p>
      </div>
    );
  }

  return (
    <div className="feedback-list">
      <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem' }}>Submitted Responses</h2>
      {feedbacks.map((item) => (
        <div key={item.id} className="card feedback-item">
          <div className="feedback-header">
            <span className="student-name">{item.name}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              <Calendar size={14} />
              {item.date}
            </div>
          </div>
          
          <div className="student-info" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <Mail size={14} />
              {item.email}
            </div>
            {item.contact && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Phone size={14} />
                {item.contact}
              </div>
            )}
          </div>
          
          <p className="feedback-message">"{item.message}"</p>
        </div>
      ))}
    </div>
  );
};

export default FeedbackList;
