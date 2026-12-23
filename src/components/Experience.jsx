export default function Experience({ items }) {
  return (
    <section
      id="experience"
      className="experience-board"
      aria-labelledby="experience-title"
    >
      <div className="experience-section-heading">
        <div>
          <span className="section-label">Experience</span>
          <h2 id="experience-title" className="section-title">
            Professional Journey
          </h2>
        </div>
      </div>
      <div className="experience-grid">
        {items.map((item, index) => (
          <article
            key={`${item.role}-${item.company}`}
            className="portfolio-card experience-item"
          >
            <span className="experience-index" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <h3 className="exp-role">{item.role}</h3>
            <p className="exp-company">{item.company}</p>
            <p className="exp-desc">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
