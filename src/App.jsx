import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import ResumeInput from './components/ResumeInput';
import JobInput from './components/JobInput';
import AnalysisResults from './components/AnalysisResults';
import { analyzeResume } from './utils/analyzer';

export default function App() {
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [results, setResults] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const canAnalyze = resumeText.trim().length > 30 && jobDescription.trim().length > 30;

  const handleAnalyze = useCallback(() => {
    if (!canAnalyze) return;

    setIsAnalyzing(true);
    setResults(null);

    // Small delay to show loading state and let animation play
    setTimeout(() => {
      const analysisResults = analyzeResume(resumeText, jobDescription);
      setResults(analysisResults);
      setIsAnalyzing(false);

      // Smooth scroll to results
      setTimeout(() => {
        const el = document.getElementById('analysis-results');
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    }, 800);
  }, [resumeText, jobDescription, canAnalyze]);

  return (
    <div className="app" id="app">
      <Header />

      {/* Input Section */}
      <div className="input-section" id="input-section">
        <ResumeInput value={resumeText} onChange={setResumeText} />
        <JobInput value={jobDescription} onChange={setJobDescription} />
      </div>

      {/* Analyze Button */}
      <div className="analyze-section">
        <button
          className={`btn-analyze ${isAnalyzing ? 'btn-analyze--loading' : ''}`}
          onClick={handleAnalyze}
          disabled={!canAnalyze || isAnalyzing}
          id="btn-analyze"
        >
          {isAnalyzing ? (
            <>
              <div className="btn-analyze__spinner" />
              Analyzing...
            </>
          ) : (
            <>🧠 Analyze Resume</>
          )}
        </button>
        {!canAnalyze && (
          <p className="analyze-hint">
            Paste both your resume and a job description to enable analysis
          </p>
        )}
      </div>

      {/* Results */}
      {results && <AnalysisResults results={results} />}

      {/* Empty State */}
      {!results && !isAnalyzing && (
        <div className="empty-state" id="empty-state">
          <div className="empty-state__icon">🎯</div>
          <div className="empty-state__title">Ready to analyze your resume</div>
          <div className="empty-state__description">
            Paste your resume and a job description above, then click analyze to get 
            instant AI-powered insights and recommendations.
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <p className="footer__text">
          Built with React & NLP algorithms by{' '}
          <a
            href="https://github.com/Vardhireddysaivardhanreddy"
            className="footer__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Sai Vardhan Reddy
          </a>
        </p>
      </footer>
    </div>
  );
}
