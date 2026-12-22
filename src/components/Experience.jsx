export default function Experience({ items }) {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Experience</span>
          <h2 className="section-title">Professional Journey</h2>
        </div>
        <div className="experience-list">
          {items.map((item) => (
            <article key={`${item.role}-${item.company}`} className="exp-card">
              <h3 className="exp-role">{item.role}</h3>
              <p className="exp-company">{item.company}</p>
              <p className="exp-desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
