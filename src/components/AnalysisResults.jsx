import React, { useState } from 'react';
import ScoreGauge from './ScoreGauge';
import KeywordCloud from './KeywordCloud';
import SkillGapCard from './SkillGapCard';
import SectionFeedback from './SectionFeedback';

function getGradeClass(score) {
  if (score >= 75) return 'excellent';
  if (score >= 55) return 'good';
  if (score >= 35) return 'moderate';
  return 'poor';
}

export default function AnalysisResults({ results }) {
  const [copied, setCopied] = useState(false);

  const gradeClass = getGradeClass(results.overallScore);

  const handleCopy = () => {
    const summary = generateTextSummary(results);
    navigator.clipboard.writeText(summary).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div className="results" id="analysis-results">
      {/* Results Header */}
      <div className="results__header">
        <h2 className="results__title">Analysis Results</h2>
        <div style={{ marginTop: '8px' }}>
          <span className={`grade-badge grade-badge--${gradeClass}`}>
            Grade {results.grade} — {results.gradeLabel}
          </span>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="stats-bar" id="stats-bar">
        <div className="stat-item">
          <div className="stat-item__value">{results.stats.resumeKeywordCount}</div>
          <div className="stat-item__label">Resume Keywords</div>
        </div>
        <div className="stat-item">
          <div className="stat-item__value">{results.stats.jdKeywordCount}</div>
          <div className="stat-item__label">JD Keywords</div>
        </div>
        <div className="stat-item">
          <div className="stat-item__value">{results.stats.matchedCount}</div>
          <div className="stat-item__label">Matched</div>
        </div>
        <div className="stat-item">
          <div className="stat-item__value">{results.stats.missingCount}</div>
          <div className="stat-item__label">Missing</div>
        </div>
      </div>

      {/* Score Gauges */}
      <div className="score-overview" id="score-overview">
        <ScoreGauge score={results.matchScore} label="Keyword Match" />
        <ScoreGauge score={results.atsScore} label="ATS Score" />
        <ScoreGauge score={results.overallScore} label="Overall Score" />
      </div>

      {/* Keyword Analysis */}
      <KeywordCloud matched={results.matched} missing={results.missing} />

      {/* Skill Gap Analysis */}
      {results.skillGaps.length > 0 && (
        <div className="skillgap-section" id="skill-gaps">
          <h2 className="section-title">
            <span className="section-title__icon">📊</span>
            Skill Gap Analysis
          </h2>
          <div className="skillgap-grid">
            {results.skillGaps.map((gap, index) => (
              <SkillGapCard key={gap.category} gap={gap} index={index} />
            ))}
          </div>
        </div>
      )}

      {/* Section Feedback */}
      {results.sectionFeedback.length > 0 && (
        <SectionFeedback feedback={results.sectionFeedback} />
      )}

      {/* ATS Feedback */}
      {results.atsFeedback.length > 0 && (
        <div className="ats-section" id="ats-feedback">
          <h2 className="section-title">
            <span className="section-title__icon">🤖</span>
            ATS Compatibility Details
          </h2>
          <div className="ats-list">
            {results.atsFeedback.map((item, index) => (
              <div key={index} className={`ats-item ats-item--${item.type}`}>
                <span className="ats-item__icon">
                  {item.type === 'success' ? '✅' : item.type === 'warning' ? '⚠️' : '❌'}
                </span>
                <span>{item.message}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Copy Results */}
      <div className="copy-section">
        <button
          className={`btn-copy ${copied ? 'btn-copy--copied' : ''}`}
          onClick={handleCopy}
          id="btn-copy-results"
        >
          {copied ? '✓ Copied to Clipboard!' : '📋 Copy Analysis Summary'}
        </button>
      </div>
    </div>
  );
}

/**
 * Generate a plain-text summary of the analysis for clipboard
 */
function generateTextSummary(results) {
  let text = `AI Resume Analysis Summary\n`;
  text += `========================\n\n`;
  text += `Overall Score: ${results.overallScore}% (Grade ${results.grade} — ${results.gradeLabel})\n`;
  text += `Keyword Match: ${results.matchScore}%\n`;
  text += `ATS Score: ${results.atsScore}%\n\n`;
  text += `Keywords: ${results.stats.matchedCount} matched, ${results.stats.missingCount} missing out of ${results.stats.jdKeywordCount} JD keywords\n\n`;

  if (results.missing.length > 0) {
    text += `Missing Keywords:\n`;
    results.missing.forEach(m => {
      text += `  • ${m.keyword} (${m.category})\n`;
    });
    text += `\n`;
  }

  results.sectionFeedback.forEach(fb => {
    text += `${fb.icon} ${fb.title}: ${fb.message}\n`;
  });

  text += `\n— Generated by AI Resume Analyzer`;
  return text;
}
