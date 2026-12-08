import { useEffect, useState } from 'react'
import { CHECKPOINTS, MODERATOR, RESOURCES } from './scenes'
import { CommunityScene, Pipeline, SecureNet, RiskLayers, QrPlaceholder, Icon } from './Visuals'

// Small helper: staggered reveal. `i` sets the order in which elements arrive.
const R = ({ i = 0, as: Tag = 'div', className = '', children, ...rest }) => (
  <Tag className={`rv ${className}`} style={{ '--i': i }} {...rest}>{children}</Tag>
)

const Avatar = ({ person, size = '' }) => (
  <div className={`avatar ${size}`}>
    {person.photo ? <img src={person.photo} alt={person.name || person.presenter} /> : <span>{person.initials}</span>}
  </div>
)

const Kicker = ({ children, i = 0 }) => (
  <R i={i} className="kicker"><span className="kicker-line" />{children}</R>
)

function Title() {
  return (
    <div className="split">
      <div className="col">
        <Kicker>CDM Road to Resilience: Checkpoint 2026</Kicker>
        <R i={1} as="h1" className="h-hero">Digital Permitting<br />for Risk Reduction</R>
        <R i={2} className="hero-sub"><span className="grad">Planning at Speed</span></R>
        <R i={3} className="chips">
          <span className="chip">8 December 2026</span>
          <span className="chip">Georgetown, Guyana</span>
          <span className="chip">Learning Lab</span>
        </R>
        <R i={5} className="host">
          <Avatar person={MODERATOR} size="md" />
          <div>
            <span className="cp-tag">Your Moderator</span>
            <strong>{MODERATOR.name}</strong>
            <em>{MODERATOR.role}</em>
            <em className="dim">{MODERATOR.role2}</em>
          </div>
        </R>
      </div>
      <R i={2} className="col visual-col"><CommunityScene /></R>
    </div>
  )
}

function Overview() {
  const strands = [
    { icon: 'permit', title: 'Digital permitting', text: 'Improving the efficiency and transparency of multi-agency review' },
    { icon: 'risk', title: 'Climate risk information', text: 'Identifying vulnerable infrastructure and prioritising resilience investments' },
    { icon: 'shield', title: 'Secure digital systems', text: 'Cybersecurity and digital safeguards for trusted, resilient systems' }
  ]
  const steps = [
    { icon: 'flag', label: 'One development challenge' },
    { icon: 'route', label: 'Three checkpoints' },
    { icon: 'screen', label: 'Practical demonstrations' },
    { icon: 'chat', label: 'Discussion' }
  ]
  return (
    <div className="stack">
      <Kicker>About this Learning Lab</Kicker>
      <R i={1} as="h1" className="h-lg">
        How digital tools and risk information support <span className="grad">faster, more transparent and risk-informed</span> development decisions
      </R>
      <div className="grid3">
        {strands.map((s, k) => (
          <R key={s.title} i={2 + k} className="glass card">
            <div className="icon-badge"><Icon name={s.icon} /></div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </R>
        ))}
      </div>
      <R i={6} className="steps">
        <span className="subhead">How the session runs</span>
        {steps.map((st, k) => (
          <span key={st.label} className="step">
            {k > 0 && <span className="step-arrow" />}
            <Icon name={st.icon} size={22} />
            {st.label}
          </span>
        ))}
      </R>
    </div>
  )
}

function Panel() {
  return (
    <div className="stack">
      <Kicker>Your Presenters</Kicker>
      <R i={1} as="h1" className="h-md">Three perspectives on one development challenge</R>
      <div className="grid3 tall">
        {['cp1', 'cp2', 'cp3'].map((key, k) => {
          const c = CHECKPOINTS[key]
          return (
            <R key={key} i={2 + k} className={`glass card person accent-${c.accent}`}>
              <span className="cp-tag">Checkpoint {c.number}</span>
              <Avatar person={c} size="md" />
              <h3>{c.presenter}</h3>
              {c.jobTitle && <p className="org strong">{c.jobTitle}</p>}
              <p className="org">{c.org}</p>
              <div className="rule" />
              <p className="topic">{c.title}</p>
            </R>
          )
        })}
      </div>
    </div>
  )
}

function Challenge() {
  const needs = [
    { icon: 'speed', accent: 'violet', title: 'Efficient and transparent', text: 'An approval process that moves at speed and can be followed' },
    { icon: 'layers', accent: 'teal', title: 'Risk-informed', text: 'Hazard and climate risk information informing decisions' },
    { icon: 'shield', accent: 'coral', title: 'Secure and reliable', text: 'Digital systems and information that can be relied upon' }
  ]
  return (
    <div className="stack tight">
      <div className="split">
        <div className="col">
          <Kicker>The Development Challenge</Kicker>
          <R i={1} as="h1" className="h-xl smaller">
            A housing development is proposed in a <span className="grad">growing Caribbean community</span>
          </R>
          <R i={3} as="p" className="lead">
            The application must move through the relevant planning and development approval processes,
            including review across government agencies.
          </R>
        </div>
        <R i={2} className="col visual-col compact"><CommunityScene /></R>
      </div>
      <R i={7} className="subhead">Government is seeking a process that is</R>
      <div className="grid3">
        {needs.map((n, k) => (
          <R key={n.title} i={8 + k} className={`glass need-pill accent-${n.accent}`}>
            <div className="icon-badge"><Icon name={n.icon} /></div>
            <div><strong>{n.title}</strong><em>{n.text}</em></div>
          </R>
        ))}
      </div>
    </div>
  )
}

function Question() {
  return (
    <div className="stack center">
      <Kicker>The Question</Kicker>
      <R i={1} as="h1" className="h-quote">
        As the application moves through the process, how can <span className="c-violet">digital permitting</span>,{' '}
        <span className="c-teal">risk information</span> and <span className="c-coral">secure digital systems</span>{' '}
        contribute to faster, safer and better-informed development planning?
      </R>
      <div className="cp-row">
        {['cp1', 'cp2', 'cp3'].map((key, k) => {
          const c = CHECKPOINTS[key]
          return (
            <R key={key} i={3 + k} className={`glass cp-pill accent-${c.accent}`}>
              <span className="cp-num">{c.number}</span>
              <div>
                <span className="cp-tag">Checkpoint {c.number}</span>
                <strong>{c.title}</strong>
                <em>{c.org}</em>
              </div>
            </R>
          )
        })}
      </div>
    </div>
  )
}

const CP_VISUAL = {
  cp1: <Pipeline />,
  cp2: <RiskLayers />,
  cp3: <SecureNet />
}

function CpHeader({ scene }) {
  const c = CHECKPOINTS[scene.cp]
  return (
    <div className="split">
      <div className="col">
        <R i={0} className="cp-badge">
          <span className="cp-badge-num"><b>{c.number}</b></span>
          <span className="cp-badge-text">Checkpoint {c.number}</span>
        </R>
        <R i={1} as="h1" className="h-xl">{c.title}</R>
        <R i={2} as="p" className="lens">{c.lens}</R>
        <R i={4} className="host">
          <Avatar person={c} size="md" />
          <div>
            <span className="cp-tag">Presenter</span>
            <strong>{c.presenter}</strong>
            {c.jobTitle && <em>{c.jobTitle}</em>}
            <em className={c.jobTitle ? 'dim' : ''}>{c.org}</em>
          </div>
        </R>
      </div>
      <R i={1} className="col visual-col">{CP_VISUAL[scene.cp]}</R>
    </div>
  )
}

function CpPresenter({ scene }) {
  const c = CHECKPOINTS[scene.cp]
  return (
    <div className="split presenter">
      <div className="col narrow">
        <R i={0} className="cp-badge small">
          <span className="cp-badge-num"><b>{c.number}</b></span>
          <span className="cp-badge-text">Checkpoint {c.number}</span>
        </R>
        <R i={1}><Avatar person={c} size="lg" /></R>
        <R i={2} as="h1" className="h-md">{c.presenter}</R>
        {c.jobTitle && <R i={3} as="p" className="org big strong">{c.jobTitle}</R>}
        <R i={3} as="p" className="org big">{c.org}</R>
        {c.bio.length > 0 && (
          <R i={4} as="ul" className="bio">
            {c.bio.map((b) => <li key={b}>{b}</li>)}
          </R>
        )}
        <R i={5} className="mode">
          <span className="live-dot" />
          <div><strong>{c.mode}</strong><em>{c.modeDetail}</em></div>
        </R>
        {c.deckUrl && (
          <R i={6} as="a" href={c.deckUrl} className="deck-btn" {...(c.deckExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            <span>{c.deckLabel}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </R>
        )}
      </div>
      <div className="col wide-col">
        <R i={2} as="h2" className="talk">{c.talk}</R>
        <R i={3} className="subhead">{c.lead}</R>
        <div className="points">
          {c.points.map((p, k) => (
            <R key={k} i={4 + k} className="glass point">
              <span className="num">{k + 1}</span>
              <p>{p}</p>
            </R>
          ))}
        </div>
      </div>
    </div>
  )
}

function Discussion() {
  return (
    <div className="stack center">
      <Kicker>Audience Discussion</Kicker>
      <R i={1} as="h1" className="h-hero floor">The floor is <span className="grad">open</span></R>
      <R i={2} className="floor-cta">
        <span className="mic"><Icon name="mic" size={30} /></span>
        <div><strong>Raise your hand for a microphone</strong><em>Questions and reflections for any of the three presenters</em></div>
      </R>
      <div className="cp-row">
        {['cp1', 'cp2', 'cp3'].map((key, k) => {
          const c = CHECKPOINTS[key]
          return (
            <R key={key} i={3 + k} className={`glass cp-pill done accent-${c.accent}`}>
              <Avatar person={c} size="sm" />
              <div>
                <strong>{c.title}</strong>
                <em>{c.presenter}, {c.short}</em>
              </div>
            </R>
          )
        })}
      </div>
    </div>
  )
}

const RES_PAGES = []
for (let i = 0; i < RESOURCES.length; i += 3) RES_PAGES.push(RESOURCES.slice(i, i + 3))
const RES_SECONDS = 9

function Resources() {
  const [page, setPage] = useState(0)
  useEffect(() => {
    const t = setTimeout(() => setPage((p) => (p + 1) % RES_PAGES.length), RES_SECONDS * 1000)
    return () => clearTimeout(t)
  }, [page])
  return (
    <div className="stack">
      <Kicker>Thank You</Kicker>
      <R i={1} as="h1" className="h-md">Resources to support your work on <span className="grad">digital tools for risk reduction</span></R>
      <div className="carousel" key={page}>
        {RES_PAGES[page].map((r, k) => (
          <div key={r.short} className="glass res-card rv" style={{ '--i': k }}>
            {r.qr ? <img className="qr qr-real" src={r.qr} alt={`QR code to ${r.url}`} /> : <QrPlaceholder />}
            {r.qr ? <span className="res-url">{r.url}</span> : <span className="ph-note">Placeholder QR code</span>}
            <div className="res-id">
              {r.logo && <span className="res-logo"><img src={r.logo} alt={`${r.short} logo`} /></span>}
              <strong>{r.short}</strong>
            </div>
            <em>{r.name}</em>
            <span className="res-text">{r.text}</span>
          </div>
        ))}
      </div>
      <div className="car-nav">
        {RES_PAGES.map((_, k) => (
          <button key={k} className={`car-dot ${k === page ? 'on' : ''}`} onClick={() => setPage(k)} aria-label={`Show partners group ${k + 1}`}>
            {k === page && <span style={{ animationDuration: RES_SECONDS + 's' }} />}
          </button>
        ))}
        <span className="car-note">Scan a code to visit the partner's programmes and resources</span>
      </div>
    </div>
  )
}

export const LAYOUTS = {
  title: Title,
  overview: Overview,
  panel: Panel,
  challenge: Challenge,
  question: Question,
  cpHeader: CpHeader,
  cpPresenter: CpPresenter,
  discussion: Discussion,
  resources: Resources
}
