import { ArrowRight, Check, Copy, Download, Mail, Phone } from 'lucide-react';
import { useState } from 'react';
import { ResumeData } from '../types';

interface SunsetContactProps {
  profile: ResumeData['profile'];
  onNotify: (msg: string) => void;
}

const STARS = [
  [8, 12], [18, 22], [29, 9], [41, 18], [56, 10], [68, 20],
  [79, 8], [89, 17], [94, 28], [13, 36], [24, 30], [74, 34],
  [62, 26], [36, 28], [85, 32],
];

export function SunsetContact({ profile, onNotify }: SunsetContactProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      onNotify('EMAIL COPIED!');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify(profile.email);
    }
  };

  return (
    <section id="contact" className="sunset-section">
      {/* Twinkling pixel stars */}
      <div className="sunset-stars" aria-hidden="true">
        {STARS.map(([x, y], i) => (
          <span
            key={i}
            style={{
              position: 'absolute',
              left: `${x}%`,
              top: `${y}%`,
              width: i % 3 === 0 ? 5 : 3,
              height: i % 3 === 0 ? 5 : 3,
              background: '#fff6dc',
              opacity: i % 2 === 0 ? 0.85 : 0.45,
            }}
          />
        ))}
      </div>

      {/* Giant striped pixel setting sun */}
      <div className="sunset-sun" aria-hidden="true" />

      {/* Layered dark silhouette alpine peaks */}
      <svg
        className="sunset-mountains pixelated"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,140 L110,140 L170,95 L250,95 L320,135 L430,135 L500,80 L590,80 L670,128 L790,128 L870,70 L960,70 L1050,120 L1160,120 L1250,86 L1330,86 L1440,130 L1440,220 L0,220 Z"
          fill="#2d1a3d"
        />
        <path
          d="M0,175 L150,175 L220,140 L340,140 L420,168 L560,168 L640,132 L780,132 L890,166 L1040,166 L1130,138 L1270,138 L1360,168 L1440,168 L1440,220 L0,220 Z"
          fill="#161024"
        />
      </svg>

      <div className="sunset-inner">
        <div className="sunset-card reveal">
          <div className="sec-kicker" style={{ background: '#ffd166', color: '#16202a' }}>
            END OF VALLEY · SAY HELLO
          </div>
          <h2 className="sunset-title">Let&apos;s Build Something Smart</h2>
          <p className="sunset-sub">
            Open for internships, AI &amp; Data Science roles, computer vision collaborations,
            and interesting engineering projects.
          </p>

          <div className="sunset-cta-row">
            <a href={`mailto:${profile.email}`} className="px-btn px-btn--primary px-btn--big">
              <Mail size={16} strokeWidth={2.2} />
              <span>Email Nithin</span>
              <ArrowRight size={16} strokeWidth={2.2} />
            </a>

            <button
              type="button"
              onClick={handleCopy}
              className="px-btn px-btn--big"
              style={{ background: '#fff6dc' }}
            >
              {copied ? <Check size={16} strokeWidth={2.4} /> : <Copy size={16} strokeWidth={2.2} />}
              <span>{copied ? 'Copied!' : 'Copy Email'}</span>
            </button>
          </div>

          <div className="sunset-links">
            <a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`} className="sunset-link-pill">
              <Phone size={13} />
              <span>{profile.phone}</span>
            </a>
            {profile.socials
              .filter((s) => s.label === 'GitHub' || s.label === 'LinkedIn')
              .map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="sunset-link-pill"
                >
                  <span>{s.label} ↗</span>
                </a>
              ))}
            <a
              href={profile.resumePdfUrl}
              download="Nithin-KS-Resume.pdf"
              className="sunset-link-pill"
            >
              <Download size={13} />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>

        <footer className="px-footer">
          <span>© 2026 {profile.name.toUpperCase()}</span>
          <span>{profile.location.toUpperCase()}</span>
        </footer>
      </div>
    </section>
  );
}
