import {
  Award,
  Code2,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { resumeData } from './data/resume';
import { AwardItem, ProjectItem } from './types';
import { AlpineBackdrop } from './components/AlpineBackdrop';
import { VoxelHero } from './components/VoxelHero';
import { PixelLaptop } from './components/PixelLaptop';
import { SunsetContact } from './components/SunsetContact';
import { LoadingScreen } from './components/LoadingScreen';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedAward, setSelectedAward] = useState<AwardItem | null>(null);
  const [projectTrack, setProjectTrack] = useState<'AIML' | 'ANALYTICS'>('AIML');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2200);
  }, []);

  // Smooth scroll-triggered pixel reveal animations
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.reveal'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close modals and mobile menu on Escape
  useEffect(() => {
    if (!selectedProject && !selectedAward && !mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setSelectedAward(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject, selectedAward, mobileMenuOpen]);

  const { profile, projects, skills, education, awards } = resumeData;
  const flagship = projects[0]; // Repo Guardian — patent + journal publication
  const aimlProjects = projects.filter((p) => p.track === 'AIML');
  const analyticsProjects = projects.filter((p) => p.track === 'ANALYTICS');
  const visibleProjects = projectTrack === 'AIML' ? aimlProjects : analyticsProjects;

  const honorIcons = [ShieldCheck, FileText, Code2, Sparkles, Award, GraduationCap];
  const honorTones = ['', 'honor-icon--sky', 'honor-icon--green', '', 'honor-icon--sky', 'honor-icon--green'];

  return (
    <>
      <LoadingScreen />

      {/* Floating Pixel Top Navigation */}
      <header className="px-nav">
        <a href="#home" className="px-brand">
          <span className="px-brand-badge">NK</span>
          <span>NITHIN K S</span>
        </a>

        <nav className="px-nav-links" aria-label="Main navigation">
          <a href="#showcase" className="px-nav-link">Showcase</a>
          <a href="#work" className="px-nav-link">Projects</a>
          <a href="#about" className="px-nav-link">About</a>
          <a href="#honors" className="px-nav-link">Certs</a>
          <a href="#contact" className="px-nav-link">Contact</a>
        </nav>

        <div className="px-nav-right">
          <a
            href={profile.resumePdfUrl}
            download="Nithin-KS-Resume.pdf"
            className="px-btn px-btn--pine px-btn--sm"
          >
            <Download size={13} strokeWidth={2.2} />
            <span>CV PDF</span>
          </a>

          <button
            type="button"
            className="px-menu-btn"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? <X size={18} strokeWidth={2.4} /> : <Menu size={18} strokeWidth={2.4} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <nav className="px-mobile-drawer" aria-label="Mobile navigation">
            <a href="#showcase" className="px-mobile-link" onClick={() => setMobileMenuOpen(false)}>Showcase</a>
            <a href="#work" className="px-mobile-link" onClick={() => setMobileMenuOpen(false)}>Projects</a>
            <a href="#about" className="px-mobile-link" onClick={() => setMobileMenuOpen(false)}>About</a>
            <a href="#honors" className="px-mobile-link" onClick={() => setMobileMenuOpen(false)}>Certs</a>
            <a href="#contact" className="px-mobile-link" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          </nav>
        )}
      </header>

      <main>
        {/* 1. DAYLIGHT PIXEL ALPINE VALLEY HERO + WALKING 3D VOXEL NITHIN */}
        <section id="home" className="alpine-hero">
          <AlpineBackdrop />

          {/* Character strolling freely across the sunny meadow background */}
          <div className="voxel-meadow-stage">
            <VoxelHero />
          </div>

          <div className="hero-inner">
            <div className="hero-card">
              <div className="status-chip">
                <span className="status-pixel-dot" />
                <span>{profile.availability}</span>
              </div>

              <h1 className="hero-title">Hi, I&apos;m {profile.name}</h1>
              <p className="hero-role">{profile.headline}</p>
              <p className="hero-desc hero-desc--tight">{profile.subline}</p>
            </div>
          </div>
        </section>

        {/* 2. FLAGSHIP APP SHOWCASE (PIXEL OS WINDOW + LIVE STATS) */}
        <section id="showcase" className="px-section px-section--cream">
          <div className="container">
            <div className="sec-head reveal">
              <div>
                <span className="sec-kicker">FEATURED BUILD · PATENTED</span>
                <h2 className="sec-title">Repo Guardian</h2>
              </div>
              <p className="sec-sub">
                Automated multi-agent security &amp; bug hunter combining Semgrep, Bandit,
                GitHub CLI, and Google Gemini LLM agents.
              </p>
            </div>

            <div className="os-window reveal">
              <div className="os-titlebar">
                <div className="os-dots" aria-hidden="true">
                  <span className="os-dot os-dot--r" />
                  <span className="os-dot os-dot--y" />
                  <span className="os-dot os-dot--g" />
                </div>
                <span>REPO_GUARDIAN.EXE — MULTI-AGENT SCANNER</span>
                <span>v2.5</span>
              </div>

              <div className="flagship-grid">
                <div className="flagship-terminal" aria-label="Repo Guardian workflow preview">
                  <div className="term-line">
                    <span className="term-prompt">$</span> repo-guardian scan github.com/public-repo
                  </div>
                  <div className="term-line">
                    [1/4] Cloning repository via GitHub CLI...
                  </div>
                  <div className="term-line term-warn">
                    [2/4] Bandit + Semgrep found 3 security issues
                  </div>
                  <div className="term-line">
                    &nbsp;&nbsp;&nbsp;&nbsp;• SQL string concatenation (HIGH)
                  </div>
                  <div className="term-line">
                    &nbsp;&nbsp;&nbsp;&nbsp;• Hardcoded debug config (MEDIUM)
                  </div>
                  <div className="term-line term-fix">
                    [3/4] Gemini LLM agents drafting verified patches...
                  </div>
                  <div className="term-line term-ok">
                    [4/4] Checks passed · Fixes applied cleanly ✓
                  </div>
                  <div className="term-line" style={{ marginTop: 10 }}>
                    <span className="term-prompt">$</span> patent --status{' '}
                    <span className="term-warn">202541103590</span> <span className="term-cursor" />
                  </div>
                </div>

                <div className="flagship-info">
                  <div>
                    <h3 className="flagship-name">{flagship.title}</h3>
                    <p className="bio-p" style={{ marginBottom: 0 }}>
                      {flagship.approach}
                    </p>
                  </div>

                  <div className="stats-grid">
                    <div className="stat-tile">
                      <div className="stat-value">2025</div>
                      <div className="stat-label">Patent Filed</div>
                    </div>
                    <div className="stat-tile">
                      <div className="stat-value">VOL 01</div>
                      <div className="stat-label">Issue 03 Paper</div>
                    </div>
                    <div className="stat-tile">
                      <div className="stat-value">SAST</div>
                      <div className="stat-label">Semgrep + Bandit</div>
                    </div>
                    <div className="stat-tile">
                      <div className="stat-value">LLM</div>
                      <div className="stat-label">Gemini Agents</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="px-btn px-btn--primary"
                      onClick={() => setSelectedProject(flagship)}
                    >
                      <span>Inspect Details</span>
                    </button>
                    {flagship.repoUrl && (
                      <a
                        href={flagship.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-btn"
                      >
                        <span>GitHub</span>
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. PROJECTS SECTION WITH SIDE-BY-SIDE TRACK SWITCHER BUTTONS */}
        <section
          id="work"
          className={`px-section ${
            projectTrack === 'AIML' ? 'px-section--meadow' : 'px-section--sky'
          }`}
        >
          <div className="container">
            <div className="sec-head reveal">
              <div>
                <span className="sec-kicker">
                  {projectTrack === 'AIML' ? 'TRACK 01 · AI & ML' : 'TRACK 02 · DATA ANALYTICS'}
                </span>
                <h2 className="sec-title">
                  {projectTrack === 'AIML' ? 'AI & ML Projects' : 'Data Analytics'}
                </h2>
              </div>

              <div className="track-switcher" role="tablist" aria-label="Choose project track">
                <button
                  type="button"
                  role="tab"
                  aria-selected={projectTrack === 'AIML'}
                  className={`px-btn ${projectTrack === 'AIML' ? 'px-btn--primary' : ''}`}
                  onClick={() => setProjectTrack('AIML')}
                >
                  <span>AI &amp; ML ({aimlProjects.length})</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={projectTrack === 'ANALYTICS'}
                  className={`px-btn ${projectTrack === 'ANALYTICS' ? 'px-btn--sky' : ''}`}
                  onClick={() => setProjectTrack('ANALYTICS')}
                >
                  <span>Data Analytics ({analyticsProjects.length})</span>
                </button>
              </div>
            </div>

            <div className="laptop-grid laptop-grid--2col track-fade" key={projectTrack}>
              {visibleProjects.map((proj) => (
                <PixelLaptop
                  key={proj.id}
                  project={proj}
                  onOpen={setSelectedProject}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 4. ABOUT SECTION WITH "NOW" & "TOOLS" PIXEL PANELS */}
        <section id="about" className="px-section px-section--paper">
          <div className="container">
            <div className="sec-head reveal">
              <div>
                <span className="sec-kicker">PLAYER PROFILE</span>
                <h2 className="sec-title">About &amp; Stack</h2>
              </div>
              <p className="sec-sub">
                Background, education, what I&apos;m exploring now, and the tools I build with.
              </p>
            </div>

            <div className="about-split reveal">
              {/* Left: BIO + Education */}
              <div className="os-window">
                <div className="os-titlebar">
                  <div className="os-dots" aria-hidden="true">
                    <span className="os-dot os-dot--r" />
                    <span className="os-dot os-dot--y" />
                    <span className="os-dot os-dot--g" />
                  </div>
                  <span>BIO.TXT</span>
                  <span>UTF-8</span>
                </div>
                <div className="panel-body">
                  {profile.bio.map((line, i) => (
                    <p key={i} className="bio-p">
                      {line}
                    </p>
                  ))}

                  <div style={{ marginTop: 22 }}>
                    <div className="tool-cat">EDUCATION</div>
                    {education.map((edu) => (
                      <div key={edu.degree} className="edu-card">
                        <div>
                          <div className="edu-deg">{edu.degree}</div>
                          <div className="edu-school">{edu.school}</div>
                          <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                            {edu.detail}
                          </div>
                        </div>
                        <span className="edu-year">{edu.year}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: NOW & TOOLS panels */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                <div className="os-window">
                  <div className="os-titlebar" style={{ background: '#1e4d3b' }}>
                    <span>NOW.SYS</span>
                    <span>ACTIVE</span>
                  </div>
                  <div className="panel-body">
                    <ul className="now-list">
                      <li className="now-item">
                        <span className="now-bullet" />
                        <span>Finishing B.Tech in AI &amp; Data Science (2023–2027) at Sri Shakthi Institute.</span>
                      </li>
                      <li className="now-item">
                        <span className="now-bullet" />
                        <span>Expanding multi-agent code security tooling around Repo Guardian.</span>
                      </li>
                      <li className="now-item">
                        <span className="now-bullet" />
                        <span>Building fast computer vision &amp; analytics apps with ONNX, FastAPI &amp; Power BI.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="os-window">
                  <div className="os-titlebar">
                    <span>TOOLS.CFG</span>
                    <span>{skills.reduce((a, g) => a + g.items.length, 0)} ITEMS</span>
                  </div>
                  <div className="panel-body">
                    {skills.map((group) => (
                      <div key={group.category} className="tool-group">
                        <div className="tool-cat">{group.category.toUpperCase()}</div>
                        <div className="tag-wrap">
                          {group.items.map((item) => (
                            <span key={item} className="px-tag">
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. HONORS, PATENT, PAPER & CERTIFICATIONS (PIXEL FRAME GRID) */}
        <section id="honors" className="px-section px-section--cream">
          <div className="container">
            <div className="sec-head reveal">
              <div>
                <span className="sec-kicker">VERIFIED BADGES</span>
                <h2 className="sec-title">Certifications</h2>
              </div>
              <p className="sec-sub">
                Verified industry and skill certifications — click any card to view the certificate photo.
              </p>
            </div>

            <div className="honors-grid reveal">
              {awards.map((item, idx) => {
                const Icon = honorIcons[idx % honorIcons.length];
                return (
                  <button
                    key={item.id}
                    type="button"
                    className="honor-frame honor-frame--clickable"
                    onClick={() => setSelectedAward(item)}
                  >
                    <div className="honor-top">
                      <div className={`honor-icon ${honorTones[idx % honorTones.length]}`}>
                        <Icon size={20} strokeWidth={2.2} />
                      </div>
                      <span className="honor-year">{item.year}</span>
                    </div>
                    <h3 className="honor-title">{item.title}</h3>
                    <p className="honor-org">{item.org}</p>
                    <span className="honor-cta">
                      {item.imageUrl ? 'VIEW PHOTO ↗' : 'VIEW CERTIFICATE ↗'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 6. ATMOSPHERIC SUNSET CONTACT SECTION WITH BIG PIXEL CTA */}
        <SunsetContact profile={profile} onNotify={notify} />
      </main>

      {/* Pixel OS Project Detail Modal */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-window" onClick={(e) => e.stopPropagation()}>
            <div className="os-titlebar">
              <span>{selectedProject.category} · {selectedProject.year}</span>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#fff' }}
              >
                <X size={15} />
                <span>CLOSE</span>
              </button>
            </div>
            <div className="modal-body">
              <span className="laptop-cat">{selectedProject.client}</span>
              <h2 className="flagship-name" style={{ marginTop: 4 }}>{selectedProject.title}</h2>
              <p className="bio-p">{selectedProject.summary}</p>

              <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', marginBottom: 18 }}>
                {selectedProject.outcomes.map((o) => (
                  <div key={o.label} className="stat-tile">
                    <div className="stat-value" style={{ fontSize: '0.88rem' }}>{o.value}</div>
                    <div className="stat-label">{o.label}</div>
                  </div>
                ))}
              </div>

              <div className="tool-cat">THE CHALLENGE</div>
              <p className="bio-p">{selectedProject.challenge}</p>

              <div className="tool-cat">APPROACH</div>
              <p className="bio-p">{selectedProject.approach}</p>

              <div className="tool-cat">STACK</div>
              <div className="tag-wrap" style={{ marginBottom: 22 }}>
                {selectedProject.stack.map((t) => (
                  <span key={t} className="px-tag px-tag--dark">{t}</span>
                ))}
              </div>

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {selectedProject.repoUrl && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-btn px-btn--primary"
                  >
                    <span>View on GitHub</span>
                    <ExternalLink size={14} />
                  </a>
                )}
                <button
                  type="button"
                  className="px-btn"
                  onClick={() => setSelectedProject(null)}
                >
                  Close Window
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Pixel OS Certificate / Photo Viewer Modal */}
      {selectedAward && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedAward.title}
          onClick={() => setSelectedAward(null)}
        >
          <div className="modal-window" onClick={(e) => e.stopPropagation()}>
            <div className="os-titlebar">
              <span>CERTIFICATE_VIEWER.EXE · {selectedAward.kind}</span>
              <button
                type="button"
                onClick={() => setSelectedAward(null)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: '#fff' }}
              >
                <X size={15} />
                <span>CLOSE</span>
              </button>
            </div>
            <div className="modal-body">
              {selectedAward.imageUrl ? (
                <>
                  <div className="cert-photo-frame">
                    <img
                      src={selectedAward.imageUrl}
                      alt={selectedAward.title}
                      className="cert-photo-img"
                    />
                  </div>
                  <div className="cert-meta-bar">
                    <strong>{selectedAward.title}</strong>
                    <span>{selectedAward.org} · {selectedAward.credentialNote}</span>
                  </div>
                </>
              ) : (
                <div className="cert-placeholder">
                  <div className="cert-seal">★</div>
                  <div className="cert-placeholder-kind">{selectedAward.kind} · {selectedAward.year}</div>
                  <h3 className="cert-placeholder-title">{selectedAward.title}</h3>
                  <p className="cert-placeholder-org">{selectedAward.org}</p>
                  <p className="cert-placeholder-note">
                    {selectedAward.credentialNote}
                  </p>
                  <div className="cert-upload-tip">
                    Add your photo at <code>public{selectedAward.suggestedFile}</code> and set{' '}
                    <code>imageUrl: &apos;{selectedAward.suggestedFile}&apos;</code> in{' '}
                    <code>src/data/resume.ts</code>.
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 18 }}>
                {selectedAward.imageUrl && (
                  <a
                    href={selectedAward.imageUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-btn px-btn--primary"
                  >
                    <span>Open Full Image</span>
                    <ExternalLink size={14} />
                  </a>
                )}
                {selectedAward.verifyUrl && (
                  <a
                    href={selectedAward.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="px-btn"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink size={14} />
                  </a>
                )}
                <button
                  type="button"
                  className="px-btn"
                  onClick={() => setSelectedAward(null)}
                >
                  Close Window
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="px-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </>
  );
}
