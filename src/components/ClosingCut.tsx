import { useState } from 'react';
import { Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ClosingCut() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <footer id="contact" className="closing-cut">
      <div className="container closing-inner">
        <h2 className="display-hero">
          BUILD RELIABLE
          <br />
          SYSTEMS.
        </h2>
        <p className="closing-lead">
          Open to Software Engineer and Forward Deployed Engineer roles across Bengaluru and remote teams. Reach out directly for architecture discussions or my latest resume PDF.
        </p>

        <div className="closing-actions">
          <button type="button" className="btn btn-on-vermilion" onClick={copyEmail}>
            {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            <span>{copied ? 'Email Copied' : `Copy Email: ${PROFILE.email}`}</span>
          </button>
          <a href={PROFILE.resumeMailto} className="btn btn-secondary">
            <Mail size={16} aria-hidden="true" />
            <span>Request Resume PDF</span>
          </a>
        </div>

        <hr className="closing-rule" />

        <div className="closing-footer">
          <span>Karthikeya Suppa · Bengaluru, India · GitHub Pages</span>
          <div className="footer-links">
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={PROFILE.medium} target="_blank" rel="noopener noreferrer">
              Medium
            </a>
            <a href="https://github.com/KarthikeyaSuppa/karthikeyasuppa.github.io/blob/main/LICENSE" target="_blank" rel="noopener noreferrer">
              MIT License
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
