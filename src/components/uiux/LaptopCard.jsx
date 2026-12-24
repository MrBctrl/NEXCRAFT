// Seed data and old database rows can still hold "yourusername" placeholders.
const isReal = (value) => Boolean(value) && !value.includes('yourusername')

export default function LaptopCard({ project }) {
  return (
    <div className="laptop-card">
      <div className="laptop-frame">
        <div className="laptop-screen">
          <div className="laptop-browser-bar">
            <div className="browser-dots"><span></span><span></span><span></span></div>
            <div className="browser-url">{isReal(project.url) ? project.url : ''}</div>
          </div>
          {project.video ? (
            <video autoPlay muted loop playsInline preload="metadata">
              <source src={project.video} type="video/mp4" />
            </video>
          ) : (
            <div className="screen-placeholder">
              <div className="placeholder-icon">▶</div>
              <p>{project.title}</p>
              <span>Video coming soon</span>
            </div>
          )}
        </div>
        <div className="laptop-base">
          <div className="laptop-stand"></div>
          <div className="laptop-foot"></div>
        </div>
      </div>
      <div className="device-card-info">
        <h3 className="device-card-title">{project.title}</h3>
        <p className="device-card-desc">{project.desc}</p>
        <div className="device-card-tags">
          {project.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
        </div>
        {isReal(project.github) && (
          <a href={project.github} className="device-btn github-btn" target="_blank" rel="noopener noreferrer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg>
            View on GitHub
          </a>
        )}
      </div>
    </div>
  )
}
