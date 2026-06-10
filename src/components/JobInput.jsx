import React from 'react';

const SAMPLE_JD = `Job Title: Java Full Stack Developer

About the Role:
We are looking for a talented Java Full Stack Developer to join our engineering team. You will work on building scalable backend services and responsive web applications in an Agile environment.

Requirements:
- 0-2 years of experience in Java Full Stack Development
- Strong proficiency in Core Java, Java 8+, OOP concepts
- Experience with Spring Boot, Spring MVC, Spring Data JPA, and Hibernate
- Hands-on experience with RESTful API design and development
- Frontend skills: React JS, JavaScript (ES6+), HTML5, CSS3
- Database experience with MySQL or PostgreSQL
- Version control using Git and GitHub
- Familiarity with build tools like Maven or Gradle
- Understanding of Agile/Scrum methodology and SDLC
- Knowledge of CI/CD pipelines and deployment processes

Nice to Have:
- Experience with Docker and containerization
- Cloud exposure (AWS, GCP, or Azure)
- Experience with Microservices architecture
- Unit testing with JUnit and Mockito
- Knowledge of TypeScript and Next.js
- Understanding of design patterns and SOLID principles
- Experience with message queues (Kafka, RabbitMQ)

What We Offer:
- Competitive salary and benefits
- Opportunity to work on cutting-edge projects
- Collaborative and inclusive team environment
- Learning and development opportunities`;

export default function JobInput({ value, onChange }) {
  const charCount = value.length;

  return (
    <div className="input-panel" id="jd-input-panel">
      <div className="input-panel__header">
        <label className="input-panel__label" htmlFor="jd-textarea">
          <span className="input-panel__icon">💼</span>
          Job Description
        </label>
        <span className="input-panel__charcount">{charCount.toLocaleString()} chars</span>
      </div>
      <textarea
        id="jd-textarea"
        className="input-panel__textarea"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste the job description here...&#10;&#10;Include the full JD with requirements, qualifications, and nice-to-haves for comprehensive analysis."
        spellCheck={false}
      />
      <div className="input-panel__actions">
        <button
          className="btn-sample"
          onClick={() => onChange(SAMPLE_JD)}
          type="button"
          id="btn-sample-jd"
        >
          ✨ Load Sample
        </button>
        {value && (
          <button
            className="btn-clear"
            onClick={() => onChange('')}
            type="button"
            id="btn-clear-jd"
          >
            ✕ Clear
          </button>
        )}
      </div>
    </div>
  );
}
