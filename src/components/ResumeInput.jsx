import React from 'react';

const SAMPLE_RESUME = `Sai Vardhan Reddy Vardhireddy
Bengaluru, India | +91-7671906328 | vardhireddysaivardhanreddy@gmail.com

Professional Summary
Aspiring Java Full Stack Developer with hands-on experience building REST APIs using Spring Boot, Spring Data JPA, and MySQL, and deploying responsive React JS web applications via CI/CD pipelines. Completed intensive Java Full Stack training covering Core Java, OOP, Hibernate, and relational databases. Eager to contribute to an engineering team delivering scalable backend services and intuitive user interfaces.

Technical Skills
Languages: Java, SQL, Python, JavaScript, HTML, CSS
Backend: Spring Boot, Spring MVC, Spring Data JPA, Hibernate, JDBC, REST APIs
Frontend: React JS, HTML5, CSS3, JavaScript (ES6+)
Databases: MySQL, PostgreSQL
Tools: Git, GitHub, Maven, Postman, VS Code, Eclipse, IntelliJ IDEA
Concepts: OOP, SDLC, Agile basics, MVC architecture, CI/CD

Projects

Job Application Tracker | React JS, Vite, LocalStorage, CSS3 (2026)
- Developed and deployed a dark-themed single-page application to track job applications, interviews, and offer statuses using React JS and Vite.
- Implemented dynamic search, status-based filtering (Applied, Interview, Offer, Rejected), responsive UI cards, and localStorage-based state persistence.
- Configured GitHub Actions CI/CD pipeline for automated build and deployment to GitHub Pages.

NexusMart E-Commerce Showcase | React JS, Vite, HTML5, CSS3 (2026)
- Designed a high-fidelity e-commerce catalog with real-time multi-metric sorting, keyword search, and category-based product filters using React JS.
- Developed a slide-out cart sidebar with dynamic subtotals, tax calculations, and a validated multi-step checkout form.
- Engineered a responsive glassmorphic design system with micro-animations; deployed via GitHub Actions CI/CD.

Banking Management REST API | Java, Spring Boot, Spring Data JPA, MySQL, Postman (2026)
- Built a RESTful API for banking account management with endpoints for account creation, deposits, withdrawals, and balance inquiries using Spring Boot.
- Implemented service layer logic for transaction validation and balance checks; used Spring Data JPA with MySQL for data persistence.
- Tested all API endpoints using Postman; integrated global exception handling with custom error responses.

Education
B.Tech in Computer Science and Engineering (IoT) | CGPA: 8.02/10 | 2022-2026
Siddharth Institute of Engineering & Technology, Puttur, AP

Certifications
Python Programming — NPTEL, IIT Kharagpur (12-week course) | Elite Score
Java Full Stack Development — CodTech Solutions | Completed
Web Development (React & JavaScript) — CodTech Solutions | Completed`;

export default function ResumeInput({ value, onChange }) {
  const charCount = value.length;

  return (
    <div className="input-panel" id="resume-input-panel">
      <div className="input-panel__header">
        <label className="input-panel__label" htmlFor="resume-textarea">
          <span className="input-panel__icon">📄</span>
          Resume Text
        </label>
        <span className="input-panel__charcount">{charCount.toLocaleString()} chars</span>
      </div>
      <textarea
        id="resume-textarea"
        className="input-panel__textarea"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste your resume text here...&#10;&#10;Include your skills, experience, projects, education, and certifications for the best analysis."
        spellCheck={false}
      />
      <div className="input-panel__actions">
        <button
          className="btn-sample"
          onClick={() => onChange(SAMPLE_RESUME)}
          type="button"
          id="btn-sample-resume"
        >
          ✨ Load Sample
        </button>
        {value && (
          <button
            className="btn-clear"
            onClick={() => onChange('')}
            type="button"
            id="btn-clear-resume"
          >
            ✕ Clear
          </button>
        )}
      </div>
    </div>
  );
}
