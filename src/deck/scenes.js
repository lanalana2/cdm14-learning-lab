// Storyboard for the Learning Lab. Content is drawn from the session concept note.
// Each scene has: stage (position on the road), layout, content and a moderator cue.

export const STAGES = [
  { key: 'welcome', label: 'Welcome' },
  { key: 'challenge', label: 'The Challenge' },
  { key: 'cp1', label: 'Checkpoint 1' },
  { key: 'cp2', label: 'Checkpoint 2' },
  { key: 'cp3', label: 'Checkpoint 3' },
  { key: 'discussion', label: 'Discussion' },
  { key: 'support', label: 'Support' }
]

export const CHECKPOINTS = {
  cp1: {
    number: 1,
    accent: 'violet',
    title: 'Digital Permitting and Approvals',
    lens: 'The application has been submitted. How does it move through review, across agencies, efficiently and transparently?',
    presenter: 'Kimberly Cosbert',
    initials: 'KC',
    short: 'CH&PA',
    org: 'Government of Guyana',
    orgDetail: 'Central Housing and Planning Authority (CH&PA)',
    talk: 'Digital Permitting for Planning at Speed: Efficient and Transparent Review Systems',
    mode: 'Live demonstration',
    modeDetail: "Guyana's Single Window system",
    lead: 'Following the application through the Single Window system',
    points: [
      'How an application moves through digital submission, review and tracking, and how this streamlines processing',
      'How the digital workflow supports transparency, accountability and coordination across multiple reviewing agencies',
      'How structured review supports earlier identification of concerns, reducing the risk of unsafe or inappropriate approvals'
    ]
  },
  cp2: {
    number: 2,
    accent: 'teal',
    title: 'Climate Risk Information for Resilience Planning',
    lens: 'The application is moving through review. What does climate risk information tell us about the infrastructure and community around it?',
    presenter: 'Albert Gilharry',
    initials: 'AG',
    short: 'CCCCC',
    org: 'Caribbean Community Climate Change Centre',
    orgDetail: 'CCCCC',
    talk: 'Strategic Tool for Assessing Risks (STAR): Climate Risk Information for Resilience Planning and Investment',
    mode: 'Live demonstration',
    modeDetail: 'Strategic Tool for Assessing Risks (STAR)',
    lead: 'Using geospatial climate risk information to inform resilience decisions',
    points: [
      'How climate hazard, infrastructure and other relevant data are brought together to identify climate risk hotspots',
      'How risk information helps decision-makers identify priority areas for resilience interventions and investment',
      'How this information complements planning, infrastructure management and investment decisions'
    ]
  },
  cp3: {
    number: 3,
    accent: 'coral',
    title: 'Secure and Reliable Digital Systems',
    lens: 'Decisions now rely on connected digital systems and shared information. What safeguards keep them secure and trusted?',
    presenter: 'Candy Saunders-Alfred',
    initials: 'CS',
    short: 'CARICOM IMPACS',
    org: 'CARICOM IMPACS',
    orgDetail: 'CARICOM Implementation Agency for Crime and Security',
    talk: 'Safe and Trusted Digital Systems: Securing Risk-Informed Planning',
    mode: 'Regional perspective',
    modeDetail: 'Cybersecurity and digital resilience',
    lead: 'Safeguarding the systems demonstrated in Checkpoints 1 and 2',
    points: [
      'Key vulnerabilities affecting the security, integrity and reliability of digital government, risk-information and planning systems',
      'Good practices and safeguards to build in from the design stage, including for information exchange between agencies',
      'Regional resources, expertise and support Caribbean countries can draw on when developing or strengthening these systems'
    ]
  }
}

export const SCENES = [
  {
    id: 'title',
    stage: 'welcome',
    layout: 'title',
    cue: 'Holding screen as participants settle. Welcome the room and open the Learning Lab.'
  },
  {
    id: 'moderator',
    stage: 'welcome',
    layout: 'moderator',
    cue: 'Introduce yourself.'
  },
  {
    id: 'overview',
    stage: 'welcome',
    layout: 'overview',
    cue: 'Introduce the session: digital tools and risk information supporting faster, more transparent and risk-informed planning and development decisions.'
  },
  {
    id: 'expect',
    stage: 'welcome',
    layout: 'expect',
    cue: 'Explain how the session will run and what participants will leave with.'
  },
  {
    id: 'panel',
    stage: 'welcome',
    layout: 'panel',
    cue: 'Introduce the three presenters and their organisations. Each will take one checkpoint.'
  },
  {
    id: 'scenario-proposal',
    stage: 'challenge',
    layout: 'proposal',
    cue: 'Set the scene. A housing development is proposed in a growing Caribbean community. This is the common thread for the session.'
  },
  {
    id: 'scenario-needs',
    stage: 'challenge',
    layout: 'needs',
    cue: 'The application must move through approval and multi-agency review. Government wants three things at once: efficiency and transparency, risk-informed decisions, and secure, reliable systems.'
  },
  {
    id: 'scenario-question',
    stage: 'challenge',
    layout: 'question',
    cue: 'Pose the central question, then show how the three checkpoints will answer it.'
  },
  {
    id: 'opening-poll',
    stage: 'challenge',
    layout: 'poll',
    poll: {
      kicker: 'Opening Poll',
      question: 'Considering the development challenge, where do you see the greatest need for improvement in your own country?',
      options: [
        'Efficiency and transparency of planning and development approval processes',
        'Access to and use of climate risk information for infrastructure and resilience planning',
        'Coordination and information sharing across agencies',
        'Security and reliability of digital systems',
        'A combination of these'
      ]
    },
    cue: 'Invite participants to respond in Whova. Allow a moment, then move to Checkpoint 1.'
  },
  { id: 'cp1-header', stage: 'cp1', layout: 'cpHeader', cp: 'cp1', cue: 'Transition: the application enters the approval process. Guyana takes the first checkpoint.' },
  { id: 'cp1-presenter', stage: 'cp1', layout: 'cpPresenter', cp: 'cp1', cue: 'Introduce Kimberly Cosbert, Central Housing and Planning Authority, on behalf of the Government of Guyana. Hand over for the demonstration (10 minutes).' },
  { id: 'cp2-header', stage: 'cp2', layout: 'cpHeader', cp: 'cp2', cue: 'Transition (1 to 2 minutes): connect the approval process just demonstrated to the wider climate risk affecting infrastructure and communities.' },
  { id: 'cp2-presenter', stage: 'cp2', layout: 'cpPresenter', cp: 'cp2', cue: 'Introduce Albert Gilharry, CCCCC. Hand over for the STAR demonstration (10 minutes).' },
  { id: 'cp3-header', stage: 'cp3', layout: 'cpHeader', cp: 'cp3', cue: 'Transition (1 to 2 minutes): as these systems become connected and relied upon for decisions, they must be secure and trusted.' },
  { id: 'cp3-presenter', stage: 'cp3', layout: 'cpPresenter', cp: 'cp3', cue: 'Introduce Candy Saunders-Alfred, CARICOM IMPACS. Hand over (10 minutes).' },
  {
    id: 'discussion',
    stage: 'discussion',
    layout: 'discussion',
    cue: 'Draw the three checkpoints together, then facilitate discussion using questions submitted through Whova and from the floor.'
  },
  {
    id: 'closing-poll',
    stage: 'discussion',
    layout: 'poll',
    poll: {
      kicker: 'Closing Poll',
      question: 'Based on today’s Learning Lab, in which area would your organisation or country benefit most from further technical or resource support?',
      options: [
        'Digital permitting and development approval processes',
        'Using climate risk information to identify vulnerable infrastructure and prioritise resilience investments',
        'Information sharing and systems integration',
        'Cybersecurity and digital resilience',
        'Capacity development and technical assistance'
      ]
    },
    cue: 'Invite participants to respond to the closing poll in Whova.'
  },
  {
    id: 'support',
    stage: 'support',
    layout: 'support',
    cue: 'Invite participants to follow up with the presenters through Whova. Leave this screen up as the session closes.'
  }
]
