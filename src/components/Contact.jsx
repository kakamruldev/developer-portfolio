import { useState } from 'react';
import { Mail, Github, Linkedin, Copy, Check } from 'lucide-react';

export default function Contact({ contact }) {
  const [copyStatus, setCopyStatus] = useState('');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopyStatus('Email copied');
    } catch {
      setCopyStatus('Could not copy email. Please copy the address manually.');
    }
  }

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
            <button
              type="button"
              className="btn btn-outline copy-email-btn"
              onClick={copyEmail}
            >
              {copyStatus === 'Email copied' ? <Check size={17} /> : <Copy size={17} />}
              {copyStatus === 'Email copied' ? 'Copied' : 'Copy email'}
            </button>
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
          <span className="copy-email-status" role="status" aria-live="polite">
            {copyStatus}
          </span>
        </div>
      </div>
    </section>
  );
}
