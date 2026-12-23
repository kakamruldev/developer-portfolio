export default function About({ summary, points }) {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-label">About Me</span>
          <h2 className="section-title">Who I Am</h2>
        </div>
        <p className="about-summary">{summary}</p>
        <ul className="about-points">
          {points.map((point) => (
            <li key={point.title} className="about-point">
              <strong className="about-point-title">{point.title}:</strong>{' '}
              {point.description}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
