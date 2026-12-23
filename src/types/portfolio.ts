export type Locale = 'es' | 'en';

export interface LocalizedText {
  es: string;
  en: string;
}

export type ProjectCategory = 'native' | 'fullstack';

export type ArchitectureDiagramType =
  | 'blackscalp'
  | 'guitargods'
  | 'rotoblade'
  | 'bendzone'
  | 'atompay'
  | 'hinovera'
  | 'iandental';

export interface ProjectScreenshot {
  src: string;
  alt: LocalizedText;
  caption: LocalizedText;
}

export interface ProjectMetric {
  value: string;
  label: LocalizedText;
}

export interface ProjectCaseStudy {
  id: string;
  number: string;
  name: string;
  category: ProjectCategory;
  featured?: boolean;
  year: string;
  status: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  problem: LocalizedText;
  role: LocalizedText;
  technicalChallenge: LocalizedText;
  architectureDecisions: LocalizedText[];
  impact: LocalizedText;
  metrics: ProjectMetric[];
  stack: string[];
  accentColor: 'sky' | 'emerald' | 'amber' | 'violet';
  diagramType: ArchitectureDiagramType;
  coverImage?: string;
  screenshots?: ProjectScreenshot[];
  links: {
    live?: string;
    liveLabel?: LocalizedText;
    repo?: string;
  };
}

export interface SkillGroup {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  period: LocalizedText;
  role: LocalizedText;
  organization: string;
  organizationUrl?: string;
  type: LocalizedText;
  summary: LocalizedText;
  highlights: LocalizedText[];
  stack: string[];
}

export interface EngineeringPrinciple {
  number: string;
  title: LocalizedText;
  description: LocalizedText;
}
