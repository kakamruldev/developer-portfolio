import { ArrowRight, Mail } from 'lucide-react';

export default function Hero({ name, role, tagline, summary }) {
  return (
    <section id="top" className="hero">
      <div className="container">
        <span className="hero-badge">{role}</span>
        <h1 className="hero-title">{name}</h1>
        <p className="hero-subtitle">{tagline}</p>
        <p className="hero-summary">{summary}</p>
        <div className="hero-actions">
          <a href="#contact" className="btn btn-primary">
            <Mail size={18} />
            Get in Touch
          </a>
          <a href="#experience" className="btn btn-outline">
            View Experience
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
