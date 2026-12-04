import { CHECKPOINTS } from './scenes'
import { SitePlan, Pipeline, SecureNet, Icon } from './Visuals'

// Small helper: staggered reveal. `i` sets the order in which elements arrive.
const R = ({ i = 0, as: Tag = 'div', className = '', children, ...rest }) => (
  <Tag className={`rv ${className}`} style={{ '--i': i }} {...rest}>{children}</Tag>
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
        <R i={3} as="p" className="lead">
          One development challenge. Three checkpoints. Practical demonstrations of the digital tools
          supporting faster, safer and better-informed planning decisions.
        </R>
        <R i={4} className="chips">
          <span className="chip">8 December 2026</span>
          <span className="chip">Georgetown, Guyana</span>
          <span className="chip">Learning Lab</span>
        </R>
      </div>
      <R i={2} className="col visual-col"><SitePlan /></R>
    </div>
  )
}

function Moderator() {
  return (
    <div className="center-stack">
      <Kicker>Your Moderator</Kicker>
      <R i={1} className="avatar xl"><span>JC</span></R>
      <R i={2} as="h1" className="h-xl">Julian Cadogan</R>
      <R i={3} as="p" className="role">Founder and Technical Director, Caliper Drone Services</R>
      <R i={4} as="p" className="role dim">Company Secretary, Guyana Drone Operators Association</R>
    </div>
  )
}

function Overview() {
  const strands = [
    { icon: 'permit', title: 'Digital permitting', text: 'Improving the efficiency and transparency of multi-agency review' },
    { icon: 'risk', title: 'Climate risk information', text: 'Identifying vulnerable infrastructure and prioritising resilience investments' },
    { icon: 'shield', title: 'Secure digital systems', text: 'Cybersecurity and digital safeguards for trusted, resilient systems' }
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
      <R i={5} className="strip">
        <Icon name="screen" size={22} />
        <span>Practical demonstrations from Guyana's Single Window system and the Strategic Tool for Assessing Risks (STAR), with a regional perspective on cybersecurity and digital resilience</span>
      </R>
    </div>
  )
}

function Expect() {
  const flow = [
    { icon: 'flag', a: 'One challenge', b: 'A proposed housing development sets the scene' },
    { icon: 'route', a: 'Three checkpoints', b: 'Each presenter addresses one part of the challenge' },
    { icon: 'screen', a: 'Demonstrations', b: 'Tools and systems in use in the Caribbean' },
    { icon: 'chat', a: 'Discussion', b: 'Your questions, through Whova and from the floor' }
  ]
  const outcomes = [
    'Practical examples of how digital permitting, transparent review and climate risk information support faster, safer and better-informed decisions',
    'A clearer understanding of how geospatial climate risk information identifies vulnerable infrastructure and informs resilience planning and investment',
    'Key considerations and available regional support for secure, trusted and resilient digital systems'
  ]
  return (
    <div className="stack">
      <Kicker>What to Expect</Kicker>
      <div className="flow">
        {flow.map((f, k) => (
          <R key={f.a} i={1 + k} className="flow-step">
            <div className="flow-icon"><Icon name={f.icon} size={26} /></div>
            <h3>{f.a}</h3>
            <p>{f.b}</p>
          </R>
        ))}
      </div>
      <R i={5} className="subhead">You will leave with</R>
      <div className="grid3">
        {outcomes.map((o, k) => (
          <R key={k} i={6 + k} className="glass card slim">
            <span className="num">{k + 1}</span>
            <p>{o}</p>
          </R>
        ))}
      </div>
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
              <div className="avatar"><span>{c.initials}</span></div>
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

function Proposal() {
  return (
    <div className="split">
      <div className="col">
        <Kicker>The Development Challenge</Kicker>
        <R i={1} as="h1" className="h-xl">
          A housing development is proposed in a <span className="grad">growing Caribbean community</span>
        </R>
        <R i={3} as="p" className="lead">
          The application must move through the relevant planning and development approval processes,
          including review across government agencies.
        </R>
      </div>
      <R i={2} className="col visual-col"><SitePlan /></R>
    </div>
  )
}

function Needs() {
  const needs = [
    { icon: 'speed', accent: 'violet', title: 'Efficient and transparent', text: 'A planning and development approval process that moves at speed and can be followed by all parties' },
    { icon: 'layers', accent: 'teal', title: 'Risk-informed', text: 'Available hazard and climate risk information appropriately informing planning and development decisions' },
    { icon: 'shield', accent: 'coral', title: 'Secure and reliable', text: 'Digital systems and information that can be relied upon by those making decisions' }
  ]
  return (
    <div className="stack">
      <Kicker>The Development Challenge</Kicker>
      <R i={1} as="h1" className="h-lg">As the application moves forward, Government is seeking a process that is</R>
      <div className="grid3 tall">
        {needs.map((n, k) => (
          <R key={n.title} i={2 + k} className={`glass card need accent-${n.accent}`}>
            <div className="icon-badge lg"><Icon name={n.icon} size={34} /></div>
            <h3>{n.title}</h3>
            <p>{n.text}</p>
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

function Poll({ scene }) {
  const p = scene.poll
  return (
    <div className="stack">
      <Kicker>{p.kicker}<span className="kicker-sep" />Respond in Whova</Kicker>
      <R i={1} as="h1" className="h-md wide">{p.question}</R>
      <div className="poll">
        {p.options.map((o, k) => (
          <R key={k} i={2 + k} className="glass poll-opt">
            <span className="letter">{String.fromCharCode(65 + k)}</span>
            <span>{o}</span>
          </R>
        ))}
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
        <R i={3} className="chips">
          <span className="chip solid">{c.org}{c.org === 'Government of Guyana' ? ' - Central Housing and Planning Authority' : ''}</span>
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
        <R i={1} className="avatar lg"><span>{c.initials}</span></R>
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
        <span>Submit questions through Whova or raise your hand for a microphone</span>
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
      <Kicker>Connecting to Support</Kicker>
      <R i={1} as="h1" className="h-lg">Thank you. <span className="grad">Continue the conversation.</span></R>
      <div className="grid3">
        {orgs.map((o, k) => (
          <R key={o.key} i={2 + k} className={`glass card accent-${CHECKPOINTS[o.key].accent}`}>
            <span className="cp-tag">{o.sub}</span>
            <h3>{o.name}</h3>
            <p>{o.text}</p>
            <div className="rule" />
            <p className="contact">{CHECKPOINTS[o.key].presenter}</p>
          </R>
        ))}
      </div>
      <R i={5} className="strip">
        <Icon name="link" size={22} />
        <span>Direct follow-up questions to the presenters through Whova's networking and contact options</span>
      </R>
    </div>
  )
}

export const LAYOUTS = {
  title: Title,
  moderator: Moderator,
  overview: Overview,
  expect: Expect,
  panel: Panel,
  proposal: Proposal,
  needs: Needs,
  question: Question,
  poll: Poll,
  cpHeader: CpHeader,
  cpPresenter: CpPresenter,
  discussion: Discussion,
  support: Support
}
