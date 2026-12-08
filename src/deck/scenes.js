import albert from '../assets/albert.jpg'
import candy from '../assets/candy.jpg'
import kimberly from '../assets/kimberly.jpg'
import julian from '../assets/julian.jpg'
import qrChpa from '../assets/qr/chpa.png'
import qrCcccc from '../assets/qr/ccccc.png'
import qrImpacs from '../assets/qr/impacs.png'
import qrIdb from '../assets/qr/idb.png'
import qrCdema from '../assets/qr/cdema.png'
import qrHot from '../assets/qr/hot.png'
import qrGfdrr from '../assets/qr/gfdrr.png'
import logoChpa from '../assets/logos/chpa.png'
import logoImpacs from '../assets/logos/impacs.png'

// Storyboard for the Learning Lab. Content is drawn from the session concept note.
// Each scene has: stage (position on the road), layout, content and a moderator cue.

export const STAGES = [
  { key: 'welcome', label: 'Welcome' },
  { key: 'challenge', label: 'The Challenge' },
  { key: 'cp1', label: 'Checkpoint 1' },
  { key: 'cp2', label: 'Checkpoint 2' },
  { key: 'cp3', label: 'Checkpoint 3' },
  { key: 'discussion', label: 'Discussion' },
  { key: 'close', label: 'Resources' }
]

export const CHECKPOINTS = {
  cp1: {
    number: 1,
    accent: 'violet',
    title: 'Digital Permitting and Approvals',
    lens: 'The application has been submitted. How does it move through review, across agencies, efficiently and transparently?',
    presenter: 'Kimberly Cosbert',
    initials: 'KC',
    photo: kimberly,
    short: 'CH&PA',
    jobTitle: 'Planning Analyst',
    org: 'Government of Guyana, Central Housing and Planning Authority (CH&PA)',
    bio: [
      'Advances the Planning and Development Single Window System',
      'Assesses major development proposals and develops planning regulations and standards',
      'Bachelor of Laws (LLB) and Master\'s Degree in Sustainable Development'
    ],
    talk: 'Digital Permitting for Planning at Speed: Efficient and Transparent Review Systems',
    mode: 'Live demonstration',
    modeDetail: "Guyana's Single Window system",
    deckUrl: '/checkpoint-1/',
    deckLabel: 'Open the CH&PA presentation',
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
    photo: albert,
    short: 'CCCCC',
    jobTitle: 'Lead, Research and Climate Data Services Unit',
    org: 'Caribbean Community Climate Change Centre (CCCCC)',
    bio: [
      'Big Data Analyst and Software Engineer',
      'More than 17 years in technology and data-centric fields',
      'MSc Data Science, City University of New York'
    ],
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
    photo: candy,
    short: 'CARICOM IMPACS',
    jobTitle: 'Cyber Analyst',
    org: 'CARICOM Implementation Agency for Crime and Security (CARICOM IMPACS)',
    bio: [
      'More than 18 years in law enforcement and information technology',
      'Former ICT Technician and Digital Forensics Investigator',
      'Master\'s degree in Forensic Computing and Cybercrime Investigation'
    ],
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

export const MODERATOR = {
  name: 'Julian Cadogan',
  initials: 'JC',
  photo: julian,
  role: 'Founder and Technical Director, Caliper Drone Services',
  role2: 'Company Secretary, Guyana Drone Operators Association'
}

// Partner resources. Entries with a qr have a real QR code and website; the rest are placeholders to be confirmed.
export const RESOURCES = [
  { name: 'Central Housing and Planning Authority', short: 'CH&PA', text: 'Guyana\'s Single Window planning and development approval system', url: 'chpa.gov.gy/single-window', qr: qrChpa, logo: logoChpa },
  { name: 'Caribbean Community Climate Change Centre', short: 'CCCCC', text: 'Strategic Tool for Assessing Risks (STAR) and climate risk information', url: 'caribbeanclimate.bz', qr: qrCcccc },
  { name: 'CARICOM Implementation Agency for Crime and Security', short: 'CARICOM IMPACS', text: 'Regional cybersecurity resources, expertise and support', url: 'caricomimpacs.org', qr: qrImpacs, logo: logoImpacs },
  { name: 'Inter-American Development Bank', short: 'IDB RiskHUB', text: 'Open data, models and tools for disaster risk analysis in Latin America and the Caribbean', url: 'riskhub.iadb.org', qr: qrIdb },
  { name: 'Caribbean Disaster Emergency Management Agency', short: 'CDEMA GeoCRIS', text: 'Geospatial risk data through the Caribbean Risk Information System (CRIS)', url: 'cdema.org/cris', qr: qrCdema },
  { name: 'Humanitarian OpenStreetMap Team', short: 'HOT', text: 'Open mapping and map data that support disaster management and risk reduction', url: 'hotosm.org', qr: qrHot },
  { name: 'Global Facility for Disaster Reduction and Recovery', short: 'GFDRR', text: 'Knowledge, funding and technical assistance to understand and reduce risk from natural hazards and climate change', url: 'gfdrr.org/en', qr: qrGfdrr },
  { name: 'Caribbean Development Bank', short: 'CDB', text: 'Partner programmes and resources' },
  { name: 'European Union', short: 'EU', text: 'Partner programmes and resources' },
  { name: 'UK Foreign, Commonwealth & Development Office', short: 'FCDO', text: 'Partner programmes and resources' }
]

export const PHOTOS = [kimberly, albert, candy, julian]

export const SCENES = [
  {
    id: 'title',
    stage: 'welcome',
    layout: 'title',
    cue: 'Holding screen. Welcome the room, introduce yourself and open the Learning Lab.'
  },
  {
    id: 'overview',
    stage: 'welcome',
    layout: 'overview',
    cue: 'Introduce the session and what participants can expect: one development challenge, three checkpoints, practical demonstrations, then discussion.'
  },
  {
    id: 'panel',
    stage: 'welcome',
    layout: 'panel',
    cue: 'Introduce the three presenters and their organisations. Each will take one checkpoint.'
  },
  {
    id: 'challenge',
    stage: 'challenge',
    layout: 'challenge',
    cue: 'Set the scene. A housing development is proposed and the application must move through approval and multi-agency review. Government is seeking three things at once.'
  },
  {
    id: 'question',
    stage: 'challenge',
    layout: 'question',
    cue: 'Pose the central question, then show how the three checkpoints will answer it.'
  },
  { id: 'cp1-header', stage: 'cp1', layout: 'cpHeader', cp: 'cp1', cue: 'The application enters the approval process. Introduce Kimberly Cosbert, Planning Analyst at the Central Housing and Planning Authority (CH&PA), presenting on behalf of the Government of Guyana. She plays an active role in advancing the Planning and Development Single Window System through stakeholder engagement, interagency coordination, capacity-building and system improvement. She holds a Bachelor of Laws (LLB) and a Master\'s Degree in Sustainable Development.' },
  { id: 'cp1-presenter', stage: 'cp1', layout: 'cpPresenter', cp: 'cp1', cue: 'Hand over for the demonstration (10 minutes). This screen stays up until the presenter switches to their own display.' },
  { id: 'cp2-header', stage: 'cp2', layout: 'cpHeader', cp: 'cp2', cue: 'Transition (1 to 2 minutes): connect the approval process just demonstrated to the wider climate risk affecting infrastructure and communities. Introduce Albert Gilharry, Lead of the Research and Climate Data Services Unit at the Caribbean Community Climate Change Centre (CCCCC). A Big Data Analyst and Software Engineer with more than 17 years in technology and data-centric fields, he holds a Bachelor\'s Degree in Information Technology from the University of Belize and a Master\'s Degree in Data Science from the City University of New York.' },
  { id: 'cp2-presenter', stage: 'cp2', layout: 'cpPresenter', cp: 'cp2', cue: 'Hand over for the STAR demonstration (10 minutes).' },
  { id: 'cp3-header', stage: 'cp3', layout: 'cpHeader', cp: 'cp3', cue: 'Transition (1 to 2 minutes): as these systems become connected and relied upon for decisions, they must be secure and trusted. Introduce Candy Saunders-Alfred, Cyber Analyst at the CARICOM IMPACS Cyber Fusion. She has more than 18 years of experience as a law-enforcement officer and in information technology, including as an ICT Technician and Digital Forensics Investigator, and holds a master\'s degree in Forensic Computing and Cybercrime Investigation.' },
  { id: 'cp3-presenter', stage: 'cp3', layout: 'cpPresenter', cp: 'cp3', cue: 'Hand over (10 minutes).' },
  {
    id: 'discussion',
    stage: 'discussion',
    layout: 'discussion',
    cue: 'Draw the three checkpoints together, then open the floor for questions. Before moving on, let participants know that further questions can be put to the presenters through the Whova app after the session.'
  },
  {
    id: 'close',
    stage: 'close',
    layout: 'resources',
    cue: 'Thank the presenters and participants. Invite participants to scan the codes for resources to support their own work, and remind them that further questions to the presenters can be sent through the Whova app. Leave this screen up as the session closes.'
  }
]
