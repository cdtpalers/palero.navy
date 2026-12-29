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
  title: string;
  category: 'AI_WORKFLOW' | 'DATA_ML' | 'HARDWARE' | 'GEOSPATIAL';
  status: 'ACTIVE' | 'COMPLETED' | 'EXPLORATION';
  description: string;
  tools: string[];
  link?: string;
}

export interface FocusGroup {
  id: string;
  title: string;
  code: string;
  accent: 'gold' | 'cyan';
  items: string[];
}
