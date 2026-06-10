/**
 * analyzer.js — Core analysis engine
 * Orchestrates keyword extraction, scoring, and generates comprehensive analysis results
 */

import { STRONG_ACTION_VERBS, SECTION_INDICATORS, KEYWORD_CATEGORIES } from './keywords.js';
import {
  extractKeywords,
  calculateMatchScore,
  getKeywordComparison,
  getExtraKeywords,
  normalizeText,
  tokenize,
} from './scoring.js';

/**
 * Detect resume sections from text
 */
function detectSections(text) {
  const normalized = normalizeText(text);
  const lines = text.split(/[\r\n]+/).map(l => l.trim()).filter(Boolean);
  const sections = {};

  for (const [section, indicators] of Object.entries(SECTION_INDICATORS)) {
    const found = indicators.some(indicator => {
      const regex = new RegExp(`(?:^|\\n)\\s*${indicator.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'i');
      return regex.test(text);
    });
    sections[section] = found;
  }

  return sections;
}

/**
 * Analyze action verb usage in resume
 */
function analyzeActionVerbs(resumeText) {
  const normalized = normalizeText(resumeText);
  const tokens = normalized.split(/\s+/);
  const usedVerbs = [];
  const suggestions = [];

  for (const verb of STRONG_ACTION_VERBS) {
    if (normalized.includes(verb)) {
      usedVerbs.push(verb);
    }
  }

  if (usedVerbs.length < 5) {
    suggestions.push({
      type: 'warning',
      message: `Only ${usedVerbs.length} strong action verb${usedVerbs.length === 1 ? '' : 's'} found. Use verbs like "Engineered", "Architected", "Optimized" to strengthen your bullet points.`,
    });
  } else {
    suggestions.push({
      type: 'success',
      message: `Great! ${usedVerbs.length} strong action verbs found (${usedVerbs.slice(0, 5).join(', ')}${usedVerbs.length > 5 ? '...' : ''}).`,
    });
  }

  return { usedVerbs, suggestions };
}

/**
 * Check for quantified achievements (numbers, percentages, metrics)
 */
function analyzeQuantification(resumeText) {
  const metrics = [];
  const suggestions = [];

  // Look for numbers with context
  const numberPattern = /\d+[%+]|\d+x|\$[\d,]+|\d+\s*(?:users|clients|customers|projects|applications|endpoints|apis|pages|components|features|team|members|servers|requests|records|transactions)/gi;
  const matches = resumeText.match(numberPattern);

  if (matches && matches.length > 0) {
    metrics.push(...matches.slice(0, 10));
    suggestions.push({
      type: 'success',
      message: `Found ${matches.length} quantified achievement${matches.length === 1 ? '' : 's'}. Numbers make your resume stand out!`,
    });
  } else {
    suggestions.push({
      type: 'warning',
      message: 'No quantified achievements detected. Add metrics like "Reduced load time by 40%" or "Managed 10+ APIs" to make impact tangible.',
    });
  }

  return { metrics, suggestions };
}

/**
 * Calculate ATS compatibility score
 */
function calculateATSScore(resumeText, sections) {
  let score = 50; // Base score
  const feedback = [];

  // Check for key sections
  if (sections.experience || sections.projects) {
    score += 10;
    feedback.push({ type: 'success', message: 'Experience/Projects section detected.' });
  } else {
    feedback.push({ type: 'error', message: 'Missing Experience or Projects section — critical for ATS.' });
  }

  if (sections.skills) {
    score += 10;
    feedback.push({ type: 'success', message: 'Skills section detected.' });
  } else {
    score -= 5;
    feedback.push({ type: 'warning', message: 'Consider adding a dedicated Skills section for better ATS parsing.' });
  }

  if (sections.education) {
    score += 10;
    feedback.push({ type: 'success', message: 'Education section detected.' });
  } else {
    feedback.push({ type: 'warning', message: 'Education section not detected.' });
  }

  if (sections.summary) {
    score += 5;
    feedback.push({ type: 'success', message: 'Professional summary detected.' });
  }

  // Check resume length
  const wordCount = resumeText.split(/\s+/).filter(Boolean).length;
  if (wordCount < 100) {
    score -= 10;
    feedback.push({ type: 'error', message: `Resume seems too short (${wordCount} words). Aim for 300-700 words.` });
  } else if (wordCount > 1000) {
    score -= 5;
    feedback.push({ type: 'warning', message: `Resume may be too long (${wordCount} words). Keep it concise for ATS.` });
  } else {
    score += 5;
    feedback.push({ type: 'success', message: `Good resume length (${wordCount} words).` });
  }

  // Check for email
  if (/[\w.-]+@[\w.-]+\.\w+/.test(resumeText)) {
    score += 5;
    feedback.push({ type: 'success', message: 'Contact email detected.' });
  } else {
    feedback.push({ type: 'warning', message: 'No email address detected. Ensure contact info is present.' });
  }

  // Check for phone
  if (/[\d\s\-().+]{10,}/.test(resumeText)) {
    score += 5;
    feedback.push({ type: 'success', message: 'Phone number detected.' });
  }

  return { score: Math.min(100, Math.max(0, score)), feedback };
}

/**
 * Generate section-by-section feedback
 */
function generateSectionFeedback(resumeText, jdKeywords, resumeKeywords, sections) {
  const feedbackSections = [];

  // Skills alignment
  const skillCategories = [
    KEYWORD_CATEGORIES.PROGRAMMING_LANGUAGES,
    KEYWORD_CATEGORIES.FRONTEND,
    KEYWORD_CATEGORIES.BACKEND,
    KEYWORD_CATEGORIES.DATABASES,
    KEYWORD_CATEGORIES.CLOUD_DEVOPS,
    KEYWORD_CATEGORIES.AI_ML,
  ];

  let missingTechCount = 0;
  for (const [keyword, data] of jdKeywords) {
    if (skillCategories.includes(data.category) && !resumeKeywords.has(keyword)) {
      missingTechCount++;
    }
  }

  if (missingTechCount > 0) {
    feedbackSections.push({
      title: 'Technical Skills Gap',
      icon: '⚠️',
      type: 'warning',
      message: `${missingTechCount} technical skill${missingTechCount === 1 ? '' : 's'} from the job description ${missingTechCount === 1 ? 'is' : 'are'} missing in your resume. Add these to your skills section or demonstrate them in project descriptions.`,
    });
  } else if (jdKeywords.size > 0) {
    feedbackSections.push({
      title: 'Technical Skills',
      icon: '✅',
      type: 'success',
      message: 'All technical skills from the job description are present in your resume!',
    });
  }

  // Action verbs analysis
  const verbAnalysis = analyzeActionVerbs(resumeText);
  feedbackSections.push({
    title: 'Action Verbs',
    icon: verbAnalysis.suggestions[0]?.type === 'success' ? '✅' : '💡',
    type: verbAnalysis.suggestions[0]?.type || 'info',
    message: verbAnalysis.suggestions[0]?.message || 'Consider using strong action verbs.',
  });

  // Quantification
  const quantAnalysis = analyzeQuantification(resumeText);
  feedbackSections.push({
    title: 'Quantified Impact',
    icon: quantAnalysis.suggestions[0]?.type === 'success' ? '📊' : '💡',
    type: quantAnalysis.suggestions[0]?.type || 'info',
    message: quantAnalysis.suggestions[0]?.message || 'Add metrics to demonstrate impact.',
  });

  // Section completeness
  if (!sections.summary) {
    feedbackSections.push({
      title: 'Professional Summary',
      icon: '💡',
      type: 'tip',
      message: 'Consider adding a Professional Summary tailored to the job description. This helps ATS and recruiters quickly assess fit.',
    });
  }

  if (sections.certifications) {
    feedbackSections.push({
      title: 'Certifications',
      icon: '🏆',
      type: 'success',
      message: 'Certifications section found! This adds credibility to your profile.',
    });
  }

  return feedbackSections;
}

/**
 * MAIN ANALYSIS FUNCTION
 * Takes resume text and job description, returns comprehensive analysis
 */
export function analyzeResume(resumeText, jobDescription) {
  if (!resumeText.trim() || !jobDescription.trim()) {
    return null;
  }

  // 1. Extract keywords from both texts
  const resumeKeywords = extractKeywords(resumeText);
  const jdKeywords = extractKeywords(jobDescription);

  // 2. Calculate match score with category breakdown
  const { score: matchScore, categoryScores } = calculateMatchScore(resumeKeywords, jdKeywords);

  // 3. Get keyword comparison (matched vs missing)
  const { matched, missing } = getKeywordComparison(resumeKeywords, jdKeywords);

  // 4. Get extra keywords (in resume but not in JD)
  const extraKeywords = getExtraKeywords(resumeKeywords, jdKeywords);

  // 5. Detect resume sections
  const sections = detectSections(resumeText);

  // 6. Calculate ATS score
  const atsAnalysis = calculateATSScore(resumeText, sections);

  // 7. Generate section feedback
  const sectionFeedback = generateSectionFeedback(resumeText, jdKeywords, resumeKeywords, sections);

  // 8. Build skill gap analysis (categories with scores)
  const skillGaps = Object.entries(categoryScores)
    .filter(([_, data]) => data.total > 0)
    .map(([category, data]) => ({
      category,
      matched: data.matched,
      total: data.total,
      percentage: data.percentage,
      matchedKeywords: data.keywords.filter(k => k.status === 'matched').map(k => k.keyword),
      missingKeywords: data.keywords.filter(k => k.status === 'missing').map(k => k.keyword),
    }))
    .sort((a, b) => a.percentage - b.percentage); // Worst gaps first

  // 9. Overall grade
  const overallScore = Math.round(matchScore * 0.6 + atsAnalysis.score * 0.4);
  let grade, gradeLabel;
  if (overallScore >= 85) { grade = 'A'; gradeLabel = 'Excellent Match'; }
  else if (overallScore >= 70) { grade = 'B'; gradeLabel = 'Strong Match'; }
  else if (overallScore >= 55) { grade = 'C'; gradeLabel = 'Moderate Match'; }
  else if (overallScore >= 40) { grade = 'D'; gradeLabel = 'Needs Improvement'; }
  else { grade = 'F'; gradeLabel = 'Poor Match'; }

  return {
    matchScore,
    atsScore: atsAnalysis.score,
    overallScore,
    grade,
    gradeLabel,
    matched,
    missing,
    extraKeywords,
    skillGaps,
    sectionFeedback,
    atsFeedback: atsAnalysis.feedback,
    stats: {
      resumeKeywordCount: resumeKeywords.size,
      jdKeywordCount: jdKeywords.size,
      matchedCount: matched.length,
      missingCount: missing.length,
    },
  };
}
