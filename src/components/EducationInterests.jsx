import { GraduationCap, MapPin, Target } from 'lucide-react';

export default function EducationInterests({ education, interests, goal }) {
  const degreeMark = education.degree.match(/\(([^)]+)\)/)?.[1];

  return (
    <>
      <article
        id="education"
        className="portfolio-card education-card"
        aria-labelledby="education-card-title"
      >
        <h2 id="education-card-title" className="portfolio-card-label">
          Education
        </h2>
        <h3 className="education-degree">{education.degree}</h3>
        <p className="education-institution">
          <MapPin size={14} aria-hidden="true" />
          <span>{education.institution}</span>
        </p>
        <div className="education-artwork" aria-hidden="true">
          <GraduationCap size={43} strokeWidth={1.5} />
          {degreeMark && <span className="education-artwork-mark">{degreeMark}</span>}
        </div>
      </article>

      <article className="portfolio-card interests-card" aria-labelledby="interests-card-title">
        <h2 id="interests-card-title" className="portfolio-card-label">
          Career interests
        </h2>
        <h3 className="portfolio-card-title">Focus areas</h3>
        <div className="interest-list">
          {interests.map((interest) => (
            <span key={interest} className="interest-tag">
              <span className="interest-tag-dot" aria-hidden="true" />
              {interest}
            </span>
          ))}
        </div>
      </article>

      <article className="portfolio-card goal-card" aria-labelledby="goal-card-title">
        <h2 id="goal-card-title" className="portfolio-card-label">
          Long-term goal
        </h2>
        <Target className="goal-icon" size={25} strokeWidth={1.5} aria-hidden="true" />
        <p className="goal-text">{goal}</p>
      </article>
    </>
  );
}
