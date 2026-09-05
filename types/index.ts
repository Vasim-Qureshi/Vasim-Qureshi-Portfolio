export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  features: string[];
  tech: string[];
  category: string;
  image: string;
  imageAlt: string;
  github?: string;
  demo?: string;
  featured?: boolean;
}

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  summary: string;
  points: string[];
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: string;
  deliverables: string[];
}

export interface SkillGroup {
  category: string;
  items: { name: string; level: number }[];
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
}

export interface CertificateItem {
  title: string;
  issuer: string;
  year: string;
}
