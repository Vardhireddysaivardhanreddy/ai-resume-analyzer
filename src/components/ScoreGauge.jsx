import React, { useEffect, useState } from 'react';

function getScoreLevel(score) {
  if (score >= 75) return 'excellent';
  if (score >= 55) return 'good';
  if (score >= 35) return 'moderate';
  return 'poor';
}

export default function ScoreGauge({ score, label }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const level = getScoreLevel(score);

  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;

  useEffect(() => {
    // Animate the score counting up
    const duration = 1500;
    const steps = 60;
    const increment = score / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(score, Math.round(increment * step));
      setAnimatedScore(current);
      if (step >= steps) clearInterval(timer);
    }, duration / steps);

    return () => clearInterval(timer);
  }, [score]);

  return (
    <div className="score-card" id={`score-card-${label.replace(/\s+/g, '-').toLowerCase()}`}>
      <div className="score-card__label">{label}</div>
      <div className="score-gauge">
        <svg className="score-gauge__svg" viewBox="0 0 140 140">
          <defs>
            <linearGradient id="gradient-excellent" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
            <linearGradient id="gradient-good" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
            <linearGradient id="gradient-moderate" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#fbbf24" />
            </linearGradient>
            <linearGradient id="gradient-poor" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#fb7185" />
            </linearGradient>
          </defs>
          <circle
            className="score-gauge__bg"
            cx="70"
            cy="70"
            r={radius}
          />
          <circle
            className={`score-gauge__fill score-gauge__fill--${level}`}
            cx="70"
            cy="70"
            r={radius}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
          />
        </svg>
        <div className="score-gauge__value">
          <span className={`score-gauge__number score-gauge__number--${level}`}>
            {animatedScore}
          </span>
          <span className="score-gauge__percent">%</span>
        </div>
      </div>
    </div>
  );
}
