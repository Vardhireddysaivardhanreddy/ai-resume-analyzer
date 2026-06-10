import React from 'react';

export default function SectionFeedback({ feedback }) {
  return (
    <div className="feedback-section" id="section-feedback">
      <h2 className="section-title">
        <span className="section-title__icon">📋</span>
        Resume Feedback
      </h2>
      <div className="feedback-grid">
        {feedback.map((item, index) => (
          <div
            key={index}
            className={`feedback-card feedback-card--${item.type}`}
            style={{ animationDelay: `${index * 80}ms` }}
          >
            <span className="feedback-card__icon">{item.icon}</span>
            <div className="feedback-card__content">
              <div className="feedback-card__title">{item.title}</div>
              <div className="feedback-card__message">{item.message}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
