export default function About({ paragraphs }) {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-label">About Me</span>
          <h2 className="section-title">Who I Am</h2>
        </div>
        <div className="about-grid">
          {paragraphs.map((text, index) => (
            <p key={index} className="about-text">
              {text}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
