import { JourneyItem, ExperimentItem, FocusGroup } from './types';

export const PROFILE = {
  fullName: 'Martin Simon Palero',
  brand: 'PALERO.NAVY',
  headline: 'PMA Cadet (Class of 2027) · Future Philippine Navy Ensign · AI Hobbyist',
  tagline:
    'Bridging naval discipline and leadership with hands-on curiosity in artificial intelligence and practical tech workflows.',
  bio: [
    'I am a full-time cadet at the Philippine Military Academy (PMA), set to graduate in April 2027 and be commissioned as an Ensign in the Philippine Navy.',
    'Outside of my military training and academic responsibilities, I am an AI hobbyist who enjoys exploring artificial intelligence, experimenting with AI tools and workflows, and discovering practical ways emerging technologies can solve everyday problems.',
  ],
  location: 'San Jose, San Miguel, Iloilo, Philippines',
  coordinates: '10.78° N, 122.47° E',
  graduation: 'April 2027',
  commission: 'Ensign, Philippine Navy',
  status: 'PMA CADET // CLASS OF 2027',
  email: 'cdtpalero@gmail.com',
  phoneDisplay: '+63 968 339 9094',
  phoneHref: '+639683399094',
  githubHandle: 'cdtpalers',
  githubUrl: 'https://github.com/cdtpalers',
};

export const FOCUS_GROUPS: FocusGroup[] = [
  {
    id: 'leadership',
    title: 'Naval & Military Training',
    code: 'OPS_LEADERSHIP',
    accent: 'gold',
    items: [
      'Military Leadership',
      'Discipline & Accountability',
      'Team Coordination',
      'Strategic Thinking',
      'Voyage Planning',
      'Maneuvering Board',
      'Tactical Terrain Analysis',
    ],
  },
  {
    id: 'ai-tech',
    title: 'AI & Tech Exploration',
    code: 'AI_HOBBYIST',
    accent: 'cyan',
    items: [
      'AI Tools & Workflows',
      'Prompt Engineering',
      'AI-Assisted Building',
      'Practical Automation',
      'Data & ML Exploration',
      'QGIS Spatial Mapping',
      'Microcontroller Prototyping',
    ],
  },
];

export const JOURNEY_DATA: JourneyItem[] = [
  {
    id: 'j-pma',
    role: 'Full-Time Cadet · Incoming Ensign, Philippine Navy',
    organization: 'Philippine Military Academy (PMA)',
    period: 'Class of 2027 · Graduating April 2027',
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

export const EXPERIMENTS_DATA: ExperimentItem[] = [
  {
    id: 'e-portfolio',
    title: 'palero.navy — AI-Assisted Web Overhaul',
    category: 'AI_WORKFLOW',
    status: 'ACTIVE',
    description:
      'Designed and built this personal portfolio using AI-assisted workflows in Antigravity—exploring how non-traditional developers can go from structured brief to a clean, deployed web presence.',
    tools: ['Antigravity', 'Prompt Engineering', 'AI Workflows', 'Vercel'],
    link: 'https://github.com/cdtpalers',
  },
  {
    id: 'e-storytelling',
    title: 'AI-Scripted Storytelling & Environmental Security',
    category: 'AI_WORKFLOW',
    status: 'COMPLETED',
    description:
      'Combined an educational video project on environmental security with an AI-scripted graphic comic book series to communicate complex themes through accessible visual storytelling.',
    tools: ['AI Scripting', 'Storyboarding', 'Digital Media', 'Video Production'],
  },
  {
    id: 'e-datathon',
    title: 'Data Analytics Datathon & Readiness Modeling',
    category: 'DATA_ML',
    status: 'COMPLETED',
    description:
      'Competed in an intensive institutional data analytics datathon, experimenting with Python and R machine learning models to turn operational datasets into clear insights for leadership.',
    tools: ['Python', 'R', 'Machine Learning', 'Data Analytics'],
  },
  {
    id: 'e-iot',
    title: 'Automated Sentry & Environmental Prototypes',
    category: 'HARDWARE',
    status: 'EXPLORATION',
    description:
      'Hands-on hardware experimentation using Arduino and ESP32 microcontrollers to prototype sensor-based automated sentry units and environmental monitors for situational awareness.',
    tools: ['Arduino', 'ESP32', 'IoT Sensors', 'Prototyping'],
  },
  {
    id: 'e-gis',
    title: 'Tactical Mapping & Spatial Analysis',
    category: 'GEOSPATIAL',
    status: 'COMPLETED',
    description:
      'Georeferenced campus topographies, digitized simulated positions, and produced thematic maps in QGIS to support terrain analysis and tactical planning exercises.',
    tools: ['QGIS', 'Georeferencing', 'Terrain Analysis', 'Cartography'],
  },
];
