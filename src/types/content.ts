export type Locale = 'en' | 'ar';

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  deliverables: {
    en: string[];
    ar: string[];
  };
  typicalTenor: LocalizedText;
  allocationWeights: {
    label: LocalizedText;
    percent: number;
    tone: 'primary' | 'secondary' | 'inverted';
  }[];
}

export interface CaseStudy {
  slug: string;
  refCode: string;
  title: LocalizedText;
  sector: LocalizedText;
  facilityType: LocalizedText;
  amount: string;
  tenor: LocalizedText;
  turnaround: LocalizedText;
  location: LocalizedText;
  summary: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  outcomeMetrics: {
    label: LocalizedText;
    value: string;
  }[];
  capitalStack: {
    tranche: LocalizedText;
    share: number;
    tone: 'primary' | 'secondary' | 'inverted';
  }[];
  timeline: {
    phase: LocalizedText;
    detail: LocalizedText;
  }[];
  image: string;
}

export interface TeamMember {
  id: string;
  badge?: LocalizedText;
  name: LocalizedText;
  role: LocalizedText;
  credential: LocalizedText;
  bio: LocalizedText;
  achievements: {
    en: string[];
    ar: string[];
  };
  image: string;
}

export interface Testimonial {
  id: string;
  quote: LocalizedText;
  author: LocalizedText;
  position: LocalizedText;
  company: LocalizedText;
  mandateRef: string;
}

export interface MetricItem {
  id: string;
  code: string;
  value: number;
  prefix?: string | LocalizedText;
  suffix: string | LocalizedText;
  decimals?: number;
  label: LocalizedText;
  note: LocalizedText;
}

export interface ProcessStep {
  step: string;
  title: LocalizedText;
  duration: LocalizedText;
  description: LocalizedText;
}
