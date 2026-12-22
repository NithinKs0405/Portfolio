import { ExternalLink } from 'lucide-react';
import { ProjectItem } from '../types';

interface PixelLaptopProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
}

function LaptopScreenArt({ project }: { project: ProjectItem }) {
  if (project.id === 'proj-repo-guardian') {
    return (
      <svg viewBox="0 0 240 150" className="pixelated" style={{ width: '100%', height: '100%', display: 'block' }}>
        <rect width="240" height="150" fill="#0d161f" />
        <rect x="0" y="0" width="240" height="18" fill="#1c2a3a" />
        <rect x="8" y="6" width="6" height="6" fill="#ff5f57" />
        <rect x="18" y="6" width="6" height="6" fill="#febc2e" />
        <rect x="28" y="6" width="6" height="6" fill="#28c840" />
        <text x="44" y="12" fill="#b8cbe0" fontSize="8" fontFamily="monospace">Repo-Guardian</text>
        <rect x="14" y="30" width="90" height="7" fill="#7ee787" />
        <rect x="14" y="46" width="160" height="6" fill="#526b84" />
        <rect x="14" y="62" width="132" height="7" fill="#ffd166" />
        <rect x="14" y="78" width="194" height="6" fill="#56d4dd" />
        <rect x="14" y="94" width="152" height="7" fill="#a3f7b5" />
        <rect x="14" y="114" width="66" height="20" fill="#2f9e44" />
        <text x="22" y="127" fill="#ffffff" fontSize="8" fontFamily="monospace">PR MERGED</text>
        <rect x="90" y="114" width="54" height="20" fill="#f28c38" />
        <text x="98" y="127" fill="#16202a" fontSize="8" fontFamily="monospace">PATENT</text>
      </svg>
    );
  }

  if (project.id === 'proj-hostel-ops') {
    return (
      <svg viewBox="0 0 240 150" className="pixelated" style={{ width: '100%', height: '100%', display: 'block' }}>
        <rect width="240" height="150" fill="#13222a" />
        <rect x="0" y="0" width="240" height="18" fill="#1d323e" />
        <text x="10" y="12" fill="#8ce99a" fontSize="8" fontFamily="monospace">HOSTEL-CV · ONNX</text>
        <rect x="206" y="6" width="22" height="6" fill="#ff5f57" />
        <rect x="0" y="102" width="240" height="48" fill="#1e313c" />
        <rect x="96" y="42" width="24" height="24" fill="#d9a077" />
        <rect x="96" y="34" width="24" height="10" fill="#1d1815" />
        <rect x="88" y="66" width="40" height="46" fill="#46729c" />
        <rect x="80" y="28" width="56" height="88" fill="none" stroke="#69db7c" strokeWidth="3" strokeDasharray="10 4" />
        <rect x="80" y="118" width="66" height="14" fill="#69db7c" />
        <text x="85" y="128" fill="#102016" fontSize="8" fontFamily="monospace">ID: VERIFIED</text>
        <rect x="164" y="40" width="62" height="10" fill="#2d4c5d" />
        <rect x="164" y="56" width="50" height="8" fill="#69db7c" />
        <rect x="164" y="70" width="58" height="8" fill="#38bdf8" />
        <rect x="164" y="84" width="44" height="8" fill="#ffd166" />
      </svg>
    );
  }

  if (project.id === 'proj-aegisflow') {
    return (
      <svg viewBox="0 0 240 150" className="pixelated" style={{ width: '100%', height: '100%', display: 'block' }}>
        <rect width="240" height="150" fill="#171422" />
        <rect x="0" y="0" width="240" height="18" fill="#2a223b" />
        <text x="10" y="12" fill="#ffd166" fontSize="8" fontFamily="monospace">AEGISFOW · AML</text>
        <rect x="16" y="30" width="208" height="22" fill="#252035" />
        <rect x="24" y="37" width="84" height="8" fill="#7ee787" />
        <rect x="168" y="37" width="44" height="8" fill="#2f9e44" />
        <rect x="16" y="60" width="208" height="22" fill="#341e27" />
        <rect x="24" y="67" width="110" height="8" fill="#ff8787" />
        <rect x="168" y="67" width="44" height="8" fill="#e03131" />
        <rect x="16" y="90" width="208" height="22" fill="#252035" />
        <rect x="24" y="97" width="96" height="8" fill="#74c0fc" />
        <rect x="168" y="97" width="44" height="8" fill="#f28c38" />
        <text x="16" y="133" fill="#b197fc" fontSize="8" fontFamily="monospace">RISK STREAM: ACTIVE</text>
      </svg>
    );
  }

  if (project.id === 'proj-ai-interviewer') {
    return (
      <svg viewBox="0 0 240 150" className="pixelated" style={{ width: '100%', height: '100%', display: 'block' }}>
        <rect width="240" height="150" fill="#121e26" />
        <rect x="0" y="0" width="240" height="18" fill="#1d3340" />
        <text x="10" y="12" fill="#66d9e8" fontSize="8" fontFamily="monospace">AI-INTERVIEWER</text>
        <rect x="14" y="32" width="144" height="24" fill="#224152" />
        <rect x="22" y="40" width="118" height="7" fill="#d0ebff" />
        <rect x="82" y="66" width="144" height="26" fill="#2b5848" />
        <rect x="92" y="75" width="112" height="7" fill="#d3f9d8" />
        <rect x="14" y="102" width="166" height="24" fill="#224152" />
        <rect x="22" y="110" width="136" height="7" fill="#ffe066" />
      </svg>
    );
  }

  if (project.id === 'proj-churn') {
    return (
      <svg viewBox="0 0 240 150" className="pixelated" style={{ width: '100%', height: '100%', display: 'block' }}>
        <rect width="240" height="150" fill="#161d26" />
        <rect x="0" y="0" width="240" height="18" fill="#253242" />
        <text x="10" y="12" fill="#ffa94d" fontSize="8" fontFamily="monospace">CHURN-ANALYSIS</text>
        {/* Trend curve */}
        <polyline
          points="20,108 58,92 96,98 134,68 172,56 218,40"
          fill="none"
          stroke="#ff8787"
          strokeWidth="4"
        />
        <polyline
          points="20,122 58,116 96,104 134,90 172,82 218,64"
          fill="none"
          stroke="#69db7c"
          strokeWidth="4"
        />
        <rect x="20" y="128" width="200" height="3" fill="#48607a" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 150" className="pixelated" style={{ width: '100%', height: '100%', display: 'block' }}>
      <rect width="240" height="150" fill="#151d28" />
      <rect x="0" y="0" width="240" height="18" fill="#223042" />
      <text x="10" y="12" fill="#ffd166" fontSize="8" fontFamily="monospace">SALES-DASHBOARD</text>
      <rect x="14" y="28" width="64" height="28" fill="#223244" />
      <rect x="88" y="28" width="64" height="28" fill="#223244" />
      <rect x="162" y="28" width="64" height="28" fill="#223244" />
      <rect x="22" y="38" width="38" height="8" fill="#7ee787" />
      <rect x="96" y="38" width="42" height="8" fill="#38bdf8" />
      <rect x="170" y="38" width="34" height="8" fill="#ffd166" />
      {[42, 64, 52, 86, 74, 96, 82].map((h, i) => (
        <rect
          key={i}
          x={22 + i * 29}
          y={132 - h * 0.62}
          width="18"
          height={h * 0.62}
          fill={i === 5 ? '#f28c38' : i % 2 === 0 ? '#56d4dd' : '#7ee787'}
        />
      ))}
      <rect x="16" y="132" width="208" height="3" fill="#465c74" />
    </svg>
  );
}

export function PixelLaptop({ project, onOpen }: PixelLaptopProps) {
  return (
    <article className="laptop-card">
      <button
        type="button"
        onClick={() => onOpen(project)}
        style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', flex: 1 }}
      >
        <div className="pixel-laptop" aria-hidden="true" style={{ width: '100%' }}>
          <div className="laptop-lid">
            <div className="laptop-camera" />
            <div className="laptop-screen">
              <LaptopScreenArt project={project} />
            </div>
          </div>
          <div className="laptop-base">
            <div className="laptop-notch" />
          </div>
        </div>

        <span className="laptop-cat">{project.category}</span>
        <h3 className="laptop-title">{project.title}</h3>
        <p className="laptop-desc">{project.summary}</p>
        <div className="tag-wrap" style={{ marginBottom: 16 }}>
          {project.stack.slice(0, 4).map((tech) => (
            <span key={tech} className="px-tag">
              {tech}
            </span>
          ))}
        </div>
      </button>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 'auto' }}>
        {project.repoUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="px-btn px-btn--sm"
            style={{ background: 'var(--ink)', color: 'var(--paper)' }}
          >
            <span>GitHub Repo</span>
            <ExternalLink size={12} strokeWidth={2.2} />
          </a>
        )}
        <button
          type="button"
          className="px-btn px-btn--sm"
          onClick={() => onOpen(project)}
        >
          <span>Details</span>
        </button>
      </div>
    </article>
  );
}
