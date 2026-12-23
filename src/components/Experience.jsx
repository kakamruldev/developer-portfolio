export default function Experience({ items }) {
  return (
    <section
      id="experience"
      className="experience-board"
      aria-labelledby="experience-title"
    >
      <div className="experience-section-heading">
        <h2 id="experience-title" className="section-title">
          My Experience
        </h2>
        <span className="experience-count" aria-hidden="true">
          {String(items.length).padStart(2, '0')}
        </span>
      </div>
      <div className="experience-list">
        {items.map((item) => (
          <article key={`${item.role}-${item.company}`} className="experience-item">
            <span className="experience-dot" aria-hidden="true" />
            <div className="experience-details">
              <h3 className="exp-role">{item.role}</h3>
              <p className="exp-company">{item.company}</p>
              <p className="exp-desc">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
