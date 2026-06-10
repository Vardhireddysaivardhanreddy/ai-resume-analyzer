import React from 'react';

export default function KeywordCloud({ matched, missing }) {
  return (
    <div className="keyword-section" id="keyword-analysis">
      <h2 className="section-title">
        <span className="section-title__icon">🏷️</span>
        Keyword Analysis
      </h2>
      <div className="keyword-grid">
        {/* Matched Keywords */}
        <div className="keyword-panel" id="matched-keywords-panel">
          <div className="keyword-panel__title">
            <span style={{ color: '#34d399' }}>✓ Matched Keywords</span>
            <span className="keyword-panel__count keyword-panel__count--matched">
              {matched.length}
            </span>
          </div>
          <div className="keyword-cloud">
            {matched.length > 0 ? (
              matched.map((item, i) => (
                <span
                  key={item.keyword}
                  className="keyword-tag keyword-tag--matched"
                  style={{ animationDelay: `${i * 30}ms` }}
                  title={item.category}
                >
                  {item.keyword}
                </span>
              ))
            ) : (
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                No matching keywords found
              </span>
            )}
          </div>
        </div>

        {/* Missing Keywords */}
        <div className="keyword-panel" id="missing-keywords-panel">
          <div className="keyword-panel__title">
            <span style={{ color: '#fb7185' }}>✕ Missing Keywords</span>
            <span className="keyword-panel__count keyword-panel__count--missing">
              {missing.length}
            </span>
          </div>
          <div className="keyword-cloud">
            {missing.length > 0 ? (
              missing.map((item, i) => (
                <span
                  key={item.keyword}
                  className="keyword-tag keyword-tag--missing"
                  style={{ animationDelay: `${i * 30}ms` }}
                  title={item.category}
                >
                  {item.keyword}
                </span>
              ))
            ) : (
              <span style={{ color: '#34d399', fontSize: '0.85rem' }}>
                🎉 All JD keywords are in your resume!
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
