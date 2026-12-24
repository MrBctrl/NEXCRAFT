import { useState, useRef, useEffect } from 'react'
import { flagships } from '../../data/flagships.js'
import { fetchVisibleWebProjects } from '../../services/webProjectsService.js'
import FlagshipPortalCard from '../flagship/FlagshipPortalCard.jsx'
import LaptopCard from '../uiux/LaptopCard.jsx'

export default function SelectedWork() {
  const [othersOpen, setOthersOpen] = useState(false)
  const [webProjects, setWebProjects] = useState([])
  const panelRef = useRef(null)

  useEffect(() => {
    // Projects without a video are unfinished, so they stay off the public page.
    fetchVisibleWebProjects().then((projects) => setWebProjects(projects.filter((p) => p.video)))
  }, [])

  return (
    <div className="uiux-block reveal">
      <div className="uiux-block-label">
        <span className="uiux-block-icon">🌐</span>
        Selected Work
      </div>

      <div className="portal-grid">
        {flagships.map((f) => <FlagshipPortalCard key={f.slug} flagship={f} />)}
      </div>

      <button
        className="others-toggle"
        onClick={() => setOthersOpen((o) => !o)}
        aria-expanded={othersOpen}
      >
        Others
        <span className={`others-toggle-chevron ${othersOpen ? 'open' : ''}`}>▾</span>
      </button>

      <div
        className={`others-panel ${othersOpen ? 'open' : ''}`}
        ref={panelRef}
        style={{ maxHeight: othersOpen ? panelRef.current?.scrollHeight ?? 2000 : 0 }}
      >
        <div className="laptop-grid others-laptop-grid">
          {webProjects.map((p) => <LaptopCard key={p.id} project={p} />)}
        </div>
      </div>
    </div>
  )
}
