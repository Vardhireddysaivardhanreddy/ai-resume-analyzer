# 🧠 AI Resume Analyzer & Job Matcher

🚀 **Live Demo:** [https://vardhireddysaivardhanreddy.github.io/ai-resume-analyzer/](https://vardhireddysaivardhanreddy.github.io/ai-resume-analyzer/)

An AI-powered resume analysis tool that uses NLP algorithms to match your resume against job descriptions. Get instant insights on keyword matches, skill gaps, and ATS compatibility — all running client-side in your browser.

![AI Resume Analyzer](https://img.shields.io/badge/AI-Resume%20Analyzer-8b5cf6?style=for-the-badge&logo=react)
![React](https://img.shields.io/badge/React-18.3-61dafb?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.3-646cff?style=for-the-badge&logo=vite)

## ✨ Features

- **🎯 Match Score** — Weighted keyword matching using TF-IDF-inspired algorithms
- **🏷️ Keyword Analysis** — Visual cloud of matched vs. missing keywords with categorization
- **📊 Skill Gap Detection** — Category-wise breakdown (Languages, Frameworks, Databases, Cloud, etc.)
- **🤖 ATS Compatibility** — Section detection, action verb analysis, and formatting checks
- **📋 Resume Feedback** — Section-by-section improvement recommendations
- **📎 Copy Summary** — One-click export of analysis results
- **🌙 Premium Dark UI** — Glassmorphic design with gradient accents and micro-animations
- **⚡ 100% Client-Side** — No API keys, no backend, no data leaves your browser

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite 5 |
| NLP Engine | Custom TF-IDF, Cosine Similarity, Keyword Extraction |
| Keyword DB | 500+ categorized tech keywords with alias matching |
| Styling | Vanilla CSS with custom design system |
| Deployment | GitHub Actions CI/CD → GitHub Pages |

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/Vardhireddysaivardhanreddy/ai-resume-analyzer.git

# Navigate to project
cd ai-resume-analyzer

# Install dependencies
npm install

# Start development server
npm run dev
```

## 📦 Build & Deploy

```bash
# Production build
npm run build

# Preview production build
npm run preview
```

Deployment is automated via GitHub Actions. Push to `main` branch to trigger deployment to GitHub Pages.

## 🧪 How It Works

1. **Paste** your resume text and a job description
2. **Click Analyze** to run the NLP engine
3. **Review** your match score, missing keywords, and skill gaps
4. **Improve** your resume based on actionable feedback
5. **Copy** the analysis summary for your records

## 🧬 NLP Architecture

```
Resume Text ──→ Tokenizer ──→ Keyword Extractor ──→ TF Calculator ──┐
                                                                      ├──→ Match Score
Job Description ──→ Tokenizer ──→ Keyword Extractor ──→ IDF Weights ──┘
                                                                      │
                                                    ├──→ Skill Gap Analysis
                                                    ├──→ ATS Compatibility
                                                    └──→ Section Feedback
```

## 👤 Author

**Sai Vardhan Reddy Vardhireddy**

- GitHub: [@Vardhireddysaivardhanreddy](https://github.com/Vardhireddysaivardhanreddy)
- LinkedIn: [Sai Vardhan Reddy](https://linkedin.com/in/sai-vardhan-reddy-vardhireddy-496536386)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
