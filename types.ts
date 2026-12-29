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
