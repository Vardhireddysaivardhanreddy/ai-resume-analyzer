import React from 'react';

export default function Header() {
  return (
    <header className="header" id="header">
      <div className="header__badge">
        <span className="header__badge-dot"></span>
        AI-Powered Analysis
      </div>
      <h1 className="header__title">
        <span className="header__title-gradient">AI Resume Analyzer</span>
      </h1>
      <p className="header__subtitle">
        Paste your resume and a job description to get instant AI-powered matching analysis, 
        keyword insights, skill gap detection, and ATS compatibility scoring.
      </p>
    </header>
  );
}
