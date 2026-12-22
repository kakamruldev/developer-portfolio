import { Mail, Github, Linkedin } from 'lucide-react';

export default function Contact({ contact }) {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-box">
          <span className="section-label">Contact</span>
          <h2 className="contact-title">{contact.headline}</h2>
          <p className="contact-subtitle">
            Open to collaborating on mobile apps, backend systems, and full-stack
            software engineering opportunities.
          </p>
          <div className="contact-actions">
            <a href={`mailto:${contact.email}`} className="btn btn-primary">
              <Mail size={18} />
              Email Me
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              <Github size={18} />
              GitHub
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              <Linkedin size={18} />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
