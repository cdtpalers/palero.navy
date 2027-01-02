export interface JourneyItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  category: 'NAVAL' | 'LEADERSHIP' | 'EDUCATION';
  summary: string;
  highlights?: string[];
  tags: string[];
}

export interface ExperimentItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  category: 'AI_WORKFLOW' | 'DATA_ML' | 'HARDWARE' | 'GEOSPATIAL';
  status: 'ACTIVE' | 'COMPLETED' | 'EXPLORATION';
  description: string;
  tools: string[];
  link?: string;
}

export interface StatCard {
  value: string;
  label: string;
  sublabel: string;
}

export interface FocusPill {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  accent: 'cyan' | 'gold';
  icon: 'ai' | 'anchor' | 'radar' | 'chip';
}

export interface ToolkitItem {
  id: string;
  name: string;
  role: string;
  ringLabel: string;
  accent: 'cyan' | 'gold' | 'green' | 'blue';
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  issuedDate: string;
  credentialId: string;
  verifyUrl: string;
  focus: string;
}

export interface LanguageStat {
  name: string;
  percent: number;
  colorClass: string;
  dotClass: string;
}

export interface GitHubWrappedData {
  year: string;
  handle: string;
  percentile: string;
  powerLevel: string;
  commits: number;
  streakDays: number;
  activeDays: number;
  bestMonth: string;
  bestDay: string;
  monthlyActivity: number[];
  languages: LanguageStat[];
  snapshotImage: string;
}
