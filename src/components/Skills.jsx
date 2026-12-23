export default function Skills({ skills }) {
  const skillCount = skills.reduce((total, group) => total + group.items.length, 0);

  return (
    <article
      id="skills"
      className="portfolio-card skills-card"
      aria-labelledby="skills-card-title"
    >
      <div className="skills-card-header">
        <div>
          <h2 className="portfolio-card-label">Technical skills</h2>
          <h3 id="skills-card-title" className="portfolio-card-title">
            Tools &amp; Technologies
          </h3>
        </div>
        <span className="skills-card-count">{skillCount} technologies</span>
      </div>
      <div className="skill-group-grid">
        {skills.map((group) => (
          <div key={group.category} className="skill-group">
            <h4 className="skill-category">{group.category}</h4>
            <div className="tag-list">
              {group.items.map((item) => (
                <span key={item} className="tag">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
