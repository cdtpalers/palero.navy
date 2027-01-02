import {
  JourneyItem,
  ExperimentItem,
  StatCard,
  FocusPill,
  ToolkitItem,
  CredentialItem,
  GitHubWrappedData,
} from './types';

export const PROFILE = {
  firstName: 'Martin Simon',
  lastName: 'Palero',
  fullName: 'Martin Simon Palero',
  brand: 'PALERO.NAVY',
  roleShort: 'PMA Cadet · Future PH Navy Ensign',
  headline: 'PMA Cadet (Class of 2027) · Future Philippine Navy Ensign · AI Hobbyist',
  leadStatement:
    'Philippine Military Academy cadet focused on naval leadership, disciplined execution, and exploring practical ways artificial intelligence can solve real-world problems.',
  bio: [
    'I am a full-time cadet at the Philippine Military Academy (PMA), set to graduate in April 2027 and be commissioned as an Ensign in the Philippine Navy.',
    'Outside of military training and academic responsibilities, I am an AI hobbyist who enjoys experimenting with AI tools, modern workflows, data analytics, and emerging technologies—approaching tech with curiosity rather than as a traditional full-stack software engineer.',
  ],
  location: 'Pavia, Iloilo, Philippines',
  locationShort: 'Pavia, Iloilo, PH',
  coordinates: '10.77° N, 122.54° E',
  graduation: 'April 2027',
  commission: 'Ensign, Philippine Navy',
  status: 'PMA CLASS OF 2027',
  email: 'cdtpalero@gmail.com',
  phoneDisplay: '+63 968 339 9094',
  phoneHref: '+639683399094',
  githubHandle: 'cdtpalers',
  githubUrl: 'https://github.com/cdtpalers',
};

export const AFFILIATIONS = [
  'PMA CLASS 2027',
  'PHILIPPINE NAVY',
  'CHIVALRY BATTALION',
  'AYL 2026',
  'PSHS-WVC ILOILO',
];

export const FOCUS_PILLS: FocusPill[] = [
  {
    id: 'ai-workflows',
    title: 'AI Tools & Workflows',
    subtitle: 'Prompting, Antigravity & practical automation',
    tag: 'AI LAB',
    accent: 'cyan',
    icon: 'ai',
  },
  {
    id: 'naval-ops',
    title: 'Naval Science & Navigation',
    subtitle: 'Voyage planning & Maneuvering Board',
    tag: 'NAVAL',
    accent: 'gold',
    icon: 'anchor',
  },
  {
    id: 'geospatial',
    title: 'GIS & Tactical Mapping',
    subtitle: 'QGIS georeferencing & terrain analysis',
    tag: 'SPATIAL',
    accent: 'cyan',
    icon: 'radar',
  },
  {
    id: 'prototyping',
    title: 'Data & Hardware Prototypes',
    subtitle: 'Python/R analytics, Arduino & ESP32',
    tag: 'TECH',
    accent: 'gold',
    icon: 'chip',
  },
];

export const STATS: StatCard[] = [
  { value: '2027', label: 'PMA Class', sublabel: 'Graduating April 2027' },
  { value: 'ENS', label: 'Upcoming Rank', sublabel: 'Philippine Navy' },
  { value: '05', label: 'AI & Tech Projects', sublabel: 'Hands-on explorations' },
  { value: 'AYL ’26', label: 'Leadership', sublabel: 'Young Leaders Delegate' },
];

export const EXPERIMENTS_DATA: ExperimentItem[] = [
  {
    id: 'e-portfolio',
    code: '[001]',
    title: 'AI-Assisted Web Portfolio',
    subtitle: 'palero.navy · Antigravity Workflow',
    category: 'AI_WORKFLOW',
    status: 'ACTIVE',
    description:
      'Designed and built this personal portfolio using AI-assisted workflows in Antigravity—exploring how an AI hobbyist can go from a structured personal brief to a responsive, deployed web presence.',
    tools: ['Antigravity', 'Prompt Engineering', 'AI Workflows', 'Vercel'],
    link: 'https://github.com/cdtpalers/palero.navy',
  },
  {
    id: 'e-storytelling',
    code: '[002]',
    title: 'AI-Scripted Storytelling & Media',
    subtitle: 'Environmental Security Video & Comic Series',
    category: 'AI_WORKFLOW',
    status: 'COMPLETED',
    description:
      'Combined an educational video project on environmental security with an AI-scripted graphic comic book series to communicate complex themes through engaging visual storytelling.',
    tools: ['AI Scripting', 'Storyboarding', 'Digital Media', 'Video Production'],
  },
  {
    id: 'e-datathon',
    code: '[003]',
    title: 'Data Analytics & Readiness Modeling',
    subtitle: 'Institutional Data Analytics Datathon',
    category: 'DATA_ML',
    status: 'COMPLETED',
    description:
      'Competed in an intensive institutional data analytics datathon, experimenting with Python and R machine learning models to turn operational datasets into clear insights for leadership.',
    tools: ['Python', 'R', 'Machine Learning', 'Data Analytics'],
  },
  {
    id: 'e-iot',
    code: '[004]',
    title: 'Automated Sentry & Sensor Prototypes',
    subtitle: 'Arduino & ESP32 Hardware Exploration',
    category: 'HARDWARE',
    status: 'EXPLORATION',
    description:
      'Hands-on microcontroller experimentation using Arduino and ESP32 to prototype sensor-based automated sentry units and environmental monitors for situational awareness.',
    tools: ['Arduino', 'ESP32', 'IoT Sensors', 'Prototyping'],
  },
  {
    id: 'e-gis',
    code: '[005]',
    title: 'Tactical Mapping & Terrain Analysis',
    subtitle: 'QGIS Georeferencing & Spatial Mapping',
    category: 'GEOSPATIAL',
    status: 'COMPLETED',
    description:
      'Georeferenced campus topographies, digitized simulated positions, and generated thematic maps in QGIS to support terrain analysis and tactical planning exercises.',
    tools: ['QGIS', 'Georeferencing', 'Terrain Analysis', 'Cartography'],
  },
];

export const TOOLKIT_ITEMS: ToolkitItem[] = [
  { id: 't-antigravity', name: 'Antigravity', role: 'AI Agent IDE', ringLabel: 'AI WORKFLOW', accent: 'cyan' },
  { id: 't-gemini', name: 'Gemini', role: 'Research & Prompting', ringLabel: 'LLM SUITE', accent: 'blue' },
  { id: 't-python', name: 'Python & R', role: 'Data & ML Models', ringLabel: 'ANALYTICS', accent: 'gold' },
  { id: 't-qgis', name: 'QGIS', role: 'Tactical Mapping', ringLabel: 'GEOSPATIAL', accent: 'green' },
  { id: 't-esp32', name: 'Arduino / ESP32', role: 'Sensor Prototypes', ringLabel: 'HARDWARE', accent: 'cyan' },
  { id: 't-naval', name: 'Naval Navigation', role: 'Voyage & Maneuvering', ringLabel: 'MARITIME', accent: 'gold' },
];

export const CREDENTIALS_DATA: CredentialItem[] = [
  {
    id: 'cert-ai-fundamentals',
    title: 'AI Fundamentals',
    issuer: 'Google',
    platform: 'Coursera',
    issuedDate: 'Dec 28, 2026',
    credentialId: 'ZMAX1KW657LT',
    verifyUrl: 'https://coursera.org/verify/ZMAX1KW657LT',
    focus: 'Core AI concepts, capabilities, and responsible application',
  },
  {
    id: 'cert-ai-brainstorming',
    title: 'AI for Brainstorming and Planning',
    issuer: 'Google',
    platform: 'Coursera',
    issuedDate: 'Dec 29, 2026',
    credentialId: 'P6K1FJM1AFR7',
    verifyUrl: 'https://coursera.org/verify/P6K1FJM1AFR7',
    focus: 'Structured ideation, strategic planning, and practical AI workflows',
  },
];

export const GITHUB_WRAPPED_2026: GitHubWrappedData = {
  year: '2026',
  handle: 'cdtpalers',
  percentile: 'Top 50%',
  powerLevel: 'Adventurer',
  commits: 142,
  streakDays: 3,
  activeDays: 48,
  bestMonth: 'July',
  bestDay: 'Tue',
  // Visual month cadence reflecting the 2026 git-wrapped bar profile (peak in July)
  monthlyActivity: [8, 24, 8, 8, 8, 8, 100, 44, 24, 10, 10, 10],
  languages: [
    { name: 'TypeScript', percent: 34, colorClass: 'bg-navy-cyan', dotClass: 'bg-navy-cyan' },
    { name: 'Python', percent: 34, colorClass: 'bg-navy-gold', dotClass: 'bg-navy-gold' },
    { name: 'JavaScript', percent: 26, colorClass: 'bg-navy-blue', dotClass: 'bg-navy-blue' },
    { name: 'CSS', percent: 5, colorClass: 'bg-navy-green', dotClass: 'bg-navy-green' },
    { name: 'HTML', percent: 1, colorClass: 'bg-navy-comment', dotClass: 'bg-navy-comment' },
  ],
  snapshotImage: '/git-wrapped-2026.png',
};

export const JOURNEY_DATA: JourneyItem[] = [
  {
    id: 'j-pma',
    role: 'Full-Time Cadet · Incoming Ensign, Philippine Navy',
    organization: 'Philippine Military Academy (PMA)',
    period: 'Class of 2027 · April 2027',
    location: 'Fort del Pilar, Baguio City',
    category: 'NAVAL',
    summary:
      'Undergoing holistic military, academic, and character formation in preparation for commissioning as an officer in the Philippine Navy.',
    highlights: [
      'Naval Science & Navigation: Applied voyage planning, Maneuvering Board problem solving, and naval vessel specification analysis.',
      'Chivalry Battalion Initiatives: Authored the Battalion Squadding System pilot framework for peer mentorship and supported Project AYOS for facility serviceability.',
      'Geospatial Operations: Executed campus topographic georeferencing and thematic military mapping using QGIS.',
    ],
    tags: ['Philippine Navy', 'Leadership', 'Naval Science', 'Chivalry Battalion'],
  },
  {
    id: 'j-ayl',
    role: 'Delegate · Youth Leadership Program',
    organization: 'AYL 2026',
    period: '2026',
    category: 'LEADERSHIP',
    summary:
      'Participated in AYL 2026, engaging with fellow young leaders and synthesizing key leadership principles into a digital knowledge-sharing initiative for peers.',
    tags: ['AYL 2026', 'Peer Mentorship', 'Knowledge Sharing'],
  },
  {
    id: 'j-pshs',
    role: 'Secondary Education (STEM)',
    organization: 'Philippine Science High School – Western Visayas Campus',
    period: 'High School',
    location: 'Iloilo City, Philippines',
    category: 'EDUCATION',
    summary:
      'Built a strong analytical and scientific foundation in Iloilo City, sparking a lasting curiosity in technology, experimentation, and structured problem solving.',
    tags: ['PSHS-WVC', 'STEM Foundation', 'Iloilo City'],
  },
];
