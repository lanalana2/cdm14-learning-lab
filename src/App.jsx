import { useCallback, useEffect, useMemo, useState } from 'react'
import { SCENES, STAGES, CHECKPOINTS, PHOTOS } from './deck/scenes'
import { LAYOUTS } from './deck/Scenes'
import { Mark } from './deck/Visuals'
import logoChpa from './assets/logos/chpa.png'
import logoImpacs from './assets/logos/impacs-std.png'
import logoCcccc from './assets/logos/ccccc-full.png'

const CDM_LOGO = 'https://cdmconference.com/wp-content/uploads/2026/03/CDM-Checkpoint-logo-colour.png'
const PARTNERS = [
  { name: 'Central Housing and Planning Authority (CH&PA)', logo: logoChpa },
  { name: 'Caribbean Community Climate Change Centre (CCCCC)', logo: logoCcccc, wide: true },
  { name: 'CARICOM Implementation Agency for Crime and Security (CARICOM IMPACS)', logo: logoImpacs }
]

function CdmLogo() {
  const [ok, setOk] = useState(true)
  if (!ok) return <Mark />
  return <span className="cdm-chip"><img src={CDM_LOGO} alt="CDM14 Conference" onError={() => setOk(false)} /></span>
}

const W = 1600
const H = 900

const readHash = () => {
  const n = parseInt(window.location.hash.replace('#', ''), 10)
  return Number.isFinite(n) && n >= 1 && n <= SCENES.length ? n - 1 : 0
}

function useScale() {
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / W, window.innerHeight / H))
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])
  return scale
}

function Road({ stageIndex }) {
  const pct = (stageIndex / (STAGES.length - 1)) * 100
  return (
    <div className="road">
      <div className="road-line"><div className="road-fill" style={{ width: pct + '%' }} /></div>
      {STAGES.map((s, k) => (
        <div
          key={s.key}
          className={`road-stop ${k < stageIndex ? 'done' : ''} ${k === stageIndex ? 'active' : ''}`}
          style={{ left: (k / (STAGES.length - 1)) * 100 + '%' }}
        >
          <span className="road-node" />
          <span className="road-label">{s.label}</span>
        </div>
      ))}
    </div>
  )
}

export default function App() {
  const moderator = useMemo(() => new URLSearchParams(window.location.search).get('mode') === 'moderator', [])
  const [index, setIndex] = useState(moderator ? readHash() : 0)
  const [dir, setDir] = useState(1)
  const [notes, setNotes] = useState(false)
  const [idle, setIdle] = useState(false)
  const [full, setFull] = useState(false)
  const scale = useScale()

  const toggleFull = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen?.()
    else document.documentElement.requestFullscreen?.().catch(() => {})
  }, [])

  // Load photos up front so every screen is ready even if the connection drops later.
  useEffect(() => { PHOTOS.forEach((src) => { const im = new Image(); im.src = src }) }, [])

  useEffect(() => {
    const onFs = () => setFull(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFs)
    let t
    const wake = () => { setIdle(false); clearTimeout(t); t = setTimeout(() => setIdle(true), 2500) }
    wake()
    window.addEventListener('mousemove', wake)
    window.addEventListener('touchstart', wake)
    return () => { document.removeEventListener('fullscreenchange', onFs); window.removeEventListener('mousemove', wake); window.removeEventListener('touchstart', wake); clearTimeout(t) }
  }, [])

  const go = useCallback((next) => {
    setIndex((cur) => {
      const target = Math.max(0, Math.min(SCENES.length - 1, typeof next === 'function' ? next(cur) : next))
      if (target !== cur) setDir(target > cur ? 1 : -1)
      return target
    })
  }, [])

  useEffect(() => {
    if (moderator) window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#${index + 1}`)
  }, [index, moderator])

  useEffect(() => {
    if (!moderator) return
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      switch (e.key) {
        case 'ArrowRight': case 'PageDown': case ' ': case 'Enter':
          e.preventDefault(); go((c) => c + 1); break
        case 'ArrowLeft': case 'PageUp': case 'Backspace':
          e.preventDefault(); go((c) => c - 1); break
        case 'Home': go(0); break
        case 'End': go(SCENES.length - 1); break
        case 'n': case 'N': setNotes((v) => !v); break
        case 'f': case 'F':
          toggleFull()
          break
        default:
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [moderator, go, toggleFull])

  const scene = SCENES[index]
  const Layout = LAYOUTS[scene.layout]
  const stageIndex = STAGES.findIndex((s) => s.key === scene.stage)
  const accent = scene.cp ? CHECKPOINTS[scene.cp].accent : 'violet'

  return (
    <div className={`viewport accent-${accent} ${idle ? 'idle' : ''}`}>
      <div className="bg">
        <div className="orb orb-a" />
        <div className="orb orb-b" />
        <div className="orb orb-c" />
        <div className="gridlayer" />
        <div className="vignette" />
      </div>

      <div className="stage" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        <header className="topbar">
          <div className="brand">
            <CdmLogo />
            <span className="brand-name">CDM14 Learning Lab</span>
            <span className="brand-sep" />
            <span className="brand-title">Digital Permitting for Risk Reduction: Planning at Speed</span>
          </div>
          <div className="partners" aria-label="Presenting agencies">
            {PARTNERS.map((p) => (
              <span key={p.name} className={`partner-chip ${p.wide ? 'wide' : ''}`} title={p.name}>
                {p.logo ? <img src={p.logo} alt={p.name} /> : <b>{p.text}</b>}
              </span>
            ))}
          </div>
        </header>

        <div key={'sweep' + index} className={`sweep ${dir > 0 ? 'fwd' : 'back'}`} />
        <main key={scene.id} className={`scene layout-${scene.layout} ${dir > 0 ? 'fwd' : 'back'}`}>
          <Layout scene={scene} />
        </main>

        <Road stageIndex={stageIndex} />
      </div>

      {moderator && (
        <div className="controls">
          <button onClick={() => setNotes((v) => !v)} title="Moderator cue (N)" className={notes ? 'on' : ''}>Cue</button>
          <button onClick={() => go((c) => c - 1)} disabled={index === 0} title="Previous (Left arrow)">&#8592;</button>
          <span className="count">{index + 1} / {SCENES.length}</span>
          <button onClick={() => go((c) => c + 1)} disabled={index === SCENES.length - 1} title="Next (Right arrow)">&#8594;</button>
          <button onClick={toggleFull} title="Full screen (F)">{full ? 'Exit full screen' : 'Full screen'}</button>
        </div>
      )}
      {!moderator && (
        <div className="controls viewer">
          <button onClick={toggleFull}>{full ? 'Exit full screen' : 'Full screen'}</button>
        </div>
      )}
      {moderator && notes && (
        <div className="cue">
          <span className="cue-label">Moderator cue</span>
          <p>{scene.cue}</p>
          {SCENES[index + 1] && <p className="cue-next">Next: {SCENES[index + 1].cue}</p>}
        </div>
      )}
    </div>
  )
}
