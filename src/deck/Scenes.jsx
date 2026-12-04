import { CHECKPOINTS, MODERATOR } from './scenes'
import { SitePlan, Pipeline, SecureNet, Icon } from './Visuals'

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
      <R i={2} className="col visual-col"><SitePlan /></R>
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
              <p className="org">{c.org}</p>
              <p className="org dim">{c.orgDetail}</p>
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
        <R i={2} className="col visual-col compact"><SitePlan /></R>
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
  cp2: <SitePlan variant="risk" />,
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
            <em>{c.org}</em>
            <em className="dim">{c.orgDetail}</em>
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
        <R i={3} as="p" className="org big">{c.org}</R>
        <R i={3} as="p" className="org dim">{c.orgDetail}</R>
        <R i={4} className="mode">
          <span className="live-dot" />
          <div><strong>{c.mode}</strong><em>{c.modeDetail}</em></div>
        </R>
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
      <R i={1} as="h1" className="h-xl">Your questions</R>
      <R i={2} as="p" className="lead center-text">
        From the development approval process, through risk-informed planning, to the safeguards
        needed to support trusted digital systems.
      </R>
      <div className="cp-row">
        {['cp1', 'cp2', 'cp3'].map((key, k) => {
          const c = CHECKPOINTS[key]
          return (
            <R key={key} i={3 + k} className={`glass cp-pill done accent-${c.accent}`}>
              <span className="cp-num">{c.number}</span>
              <div>
                <strong>{c.title}</strong>
                <em>{c.presenter}, {c.short}</em>
              </div>
            </R>
          )
        })}
      </div>
      <R i={6} className="strip">
        <Icon name="chat" size={22} />
        <span>Questions from the floor: raise your hand for a microphone</span>
      </R>
    </div>
  )
}

function Support() {
  const orgs = [
    { key: 'cp1', name: 'Central Housing and Planning Authority', sub: 'Government of Guyana', text: 'Digital permitting and transparent development approval processes' },
    { key: 'cp2', name: 'Caribbean Community Climate Change Centre', sub: 'CCCCC', text: 'Climate risk information, vulnerable infrastructure and resilience investment' },
    { key: 'cp3', name: 'CARICOM IMPACS', sub: 'CARICOM Implementation Agency for Crime and Security', text: 'Cybersecurity and secure, trusted digital systems' }
  ]
  return (
    <div className="stack">
      <Kicker>Thank You</Kicker>
      <R i={1} as="h1" className="h-lg">Continue the conversation <span className="grad">with our presenters</span></R>
      <div className="grid3">
        {orgs.map((o, k) => (
          <R key={o.key} i={2 + k} className={`glass card accent-${CHECKPOINTS[o.key].accent}`}>
            <span className="cp-tag">{o.sub}</span>
            <h3>{o.name}</h3>
            <p>{o.text}</p>
            <div className="rule" />
            <div className="contact-row"><Avatar person={CHECKPOINTS[o.key]} size="sm" /><p className="contact">{CHECKPOINTS[o.key].presenter}</p></div>
          </R>
        ))}
      </div>
      <R i={5} className="strip">
        <Icon name="link" size={22} />
        <span>After the session, direct your follow-up questions to the presenters through the Whova app</span>
      </R>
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
  support: Support
}
