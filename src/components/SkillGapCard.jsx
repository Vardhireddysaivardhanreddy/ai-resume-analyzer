import React from 'react';

function getBarLevel(percentage) {
  if (percentage >= 75) return 'excellent';
  if (percentage >= 50) return 'good';
  if (percentage >= 25) return 'moderate';
  return 'poor';
}

export default function SkillGapCard({ gap, index }) {
  const level = getBarLevel(gap.percentage);

  return (
    <div
      className="skillgap-card"
      style={{ animationDelay: `${index * 80}ms` }}
      id={`skillgap-${gap.category.replace(/\s+/g, '-').toLowerCase()}`}
    >
      <div className="skillgap-card__header">
        <span className="skillgap-card__category">{gap.category}</span>
        <span className="skillgap-card__ratio">
          {gap.matched}/{gap.total}
        </span>
      </div>
      <div className="skillgap-card__bar-container">
        <div
          className={`skillgap-card__bar skillgap-card__bar--${level}`}
          style={{ width: `${gap.percentage}%` }}
        />
      </div>
      <div className="skillgap-card__keywords">
        {gap.matchedKeywords.map(kw => (
          <span key={kw} className="skillgap-keyword skillgap-keyword--matched">
            ✓ {kw}
          </span>
        ))}
        {gap.missingKeywords.map(kw => (
          <span key={kw} className="skillgap-keyword skillgap-keyword--missing">
            ✕ {kw}
          </span>
        ))}
      </div>
    </div>
  );
}
