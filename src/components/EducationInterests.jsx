export default function EducationInterests({ education, interests, goal }) {
  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <div className="two-col">
          <div>
            <div className="section-header">
              <span className="section-label">Education</span>
              <h2 className="section-title">Academic Background</h2>
            </div>
            <div className="card">
              <h3 className="card-title">{education.degree}</h3>
              <p className="exp-company">{education.institution}</p>
            </div>
          </div>

          <div>
            <div className="section-header">
              <span className="section-label">Career Interests</span>
              <h2 className="section-title">Focus &amp; Goals</h2>
            </div>
            <div className="card">
              <div className="tag-list">
                {interests.map((interest) => (
                  <span key={interest} className="tag">
                    {interest}
                  </span>
                ))}
              </div>
              <p className="goal-text">{goal}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
