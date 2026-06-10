/**
 * scoring.js — TF-IDF inspired scoring & similarity algorithms
 * Provides the mathematical backbone for resume-JD matching
 */

import { KEYWORD_DATABASE, CATEGORY_WEIGHTS, STOP_WORDS, KEYWORD_CATEGORIES } from './keywords.js';

/**
 * Normalize text for comparison
 */
export function normalizeText(text) {
  return text
    .toLowerCase()
    .replace(/['']/g, "'")
    .replace(/[""]/g, '"')
    .replace(/[\r\n]+/g, ' ')
    .replace(/[^\w\s.#+\-/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Tokenize text into individual words
 */
export function tokenize(text) {
  const normalized = normalizeText(text);
  return normalized
    .split(/\s+/)
    .filter(word => word.length > 1 && !STOP_WORDS.has(word));
}

/**
 * Extract recognized keywords from text using the keyword database
 * Returns Map<canonicalKeyword, { category, count, matchedAs }>
 */
export function extractKeywords(text) {
  const normalized = normalizeText(text);
  const found = new Map();

  for (const [canonical, { category, aliases }] of Object.entries(KEYWORD_DATABASE)) {
    const allTerms = [canonical, ...aliases];

    for (const term of allTerms) {
      // Create regex that matches the term as a whole word/phrase
      const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(`(?:^|\\s|[,;|/])${escapedTerm}(?:$|\\s|[,;|/])`, 'gi');

      if (regex.test(normalized)) {
        if (!found.has(canonical)) {
          // Count occurrences
          const matches = normalized.match(new RegExp(escapedTerm, 'gi'));
          const count = matches ? matches.length : 1;

          found.set(canonical, {
            category,
            count,
            matchedAs: term,
          });
        }
        break; // Found a match for this canonical keyword, move on
      }
    }
  }

  return found;
}

/**
 * Calculate TF (Term Frequency) for extracted keywords
 * TF(t) = count(t) / total_keywords
 */
export function calculateTF(keywordMap) {
  const totalCount = Array.from(keywordMap.values())
    .reduce((sum, { count }) => sum + count, 0);

  if (totalCount === 0) return new Map();

  const tfMap = new Map();
  for (const [keyword, data] of keywordMap) {
    tfMap.set(keyword, {
      ...data,
      tf: data.count / totalCount,
    });
  }
  return tfMap;
}

/**
 * Calculate IDF-inspired importance for JD keywords
 * Keywords mentioned more times in JD are more important
 * Also applies category weighting
 */
export function calculateImportance(keywordMap) {
  const importanceMap = new Map();
  const maxCount = Math.max(1, ...Array.from(keywordMap.values()).map(d => d.count));

  for (const [keyword, data] of keywordMap) {
    const countWeight = 0.5 + 0.5 * (data.count / maxCount); // 0.5 to 1.0
    const categoryWeight = CATEGORY_WEIGHTS[data.category] || 1.0;
    importanceMap.set(keyword, {
      ...data,
      importance: countWeight * categoryWeight,
    });
  }

  return importanceMap;
}

/**
 * Calculate weighted match score between resume and JD keywords
 * Returns a score from 0 to 100
 */
export function calculateMatchScore(resumeKeywords, jdKeywords) {
  if (jdKeywords.size === 0) return { score: 0, details: {} };

  const jdImportance = calculateImportance(jdKeywords);

  let totalWeight = 0;
  let matchedWeight = 0;
  const categoryScores = {};

  // Initialize category scores
  for (const cat of Object.values(KEYWORD_CATEGORIES)) {
    categoryScores[cat] = { matched: 0, total: 0, keywords: [] };
  }

  for (const [keyword, data] of jdImportance) {
    const weight = data.importance;
    totalWeight += weight;

    const catScore = categoryScores[data.category];
    if (catScore) {
      catScore.total += 1;
    }

    if (resumeKeywords.has(keyword)) {
      matchedWeight += weight;
      if (catScore) {
        catScore.matched += 1;
        catScore.keywords.push({ keyword, status: 'matched' });
      }
    } else {
      if (catScore) {
        catScore.keywords.push({ keyword, status: 'missing' });
      }
    }
  }

  const score = totalWeight > 0 ? Math.round((matchedWeight / totalWeight) * 100) : 0;

  // Calculate percentage per category
  for (const cat of Object.keys(categoryScores)) {
    const cs = categoryScores[cat];
    cs.percentage = cs.total > 0 ? Math.round((cs.matched / cs.total) * 100) : null;
  }

  return { score, categoryScores };
}

/**
 * Get matched and missing keywords with their categories
 */
export function getKeywordComparison(resumeKeywords, jdKeywords) {
  const matched = [];
  const missing = [];

  for (const [keyword, data] of jdKeywords) {
    const entry = {
      keyword,
      category: data.category,
      importance: (CATEGORY_WEIGHTS[data.category] || 1.0) * (0.5 + 0.5 * data.count),
    };

    if (resumeKeywords.has(keyword)) {
      matched.push(entry);
    } else {
      missing.push(entry);
    }
  }

  // Sort by importance (highest first)
  matched.sort((a, b) => b.importance - a.importance);
  missing.sort((a, b) => b.importance - a.importance);

  return { matched, missing };
}

/**
 * Calculate additional resume-only keywords (not in JD but worth highlighting)
 */
export function getExtraKeywords(resumeKeywords, jdKeywords) {
  const extra = [];
  for (const [keyword, data] of resumeKeywords) {
    if (!jdKeywords.has(keyword)) {
      extra.push({ keyword, category: data.category });
    }
  }
  return extra;
}
