export interface PersonalMeta {
  name: { first: string; last: string; initials: string };
  title: string;
  roles: string[];
  tagline: string;
  bio: string[];
  philosophy: { lead: string; emphasis: string };
  location: string;
  availability: "available" | "open-to-offers" | "not-available";
  links: {
    email: string;
    github: string;
    linkedin: string;
    resume: string;
  };
  metrics: Array<{ value: number; prefix?: string; suffix?: string; label: string }>;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: { start: string; end: string };
  location: string;
  type: "full-time" | "contract" | "consulting" | "freelance";
  summary: string;
  impact: Array<{ metric: string; description: string }>;
  techStack: string[];
  current?: boolean;
}

export type ProjectCategory =
  | "enterprise"
  | "infrastructure"
  | "product"
  | "open-source"
  | "client-facing";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  role: string;
  category: ProjectCategory;
  featuredSize: "large" | "wide" | "standard";
  tech: string[];
  outcomes: string[];
  links: { github?: string; live?: string };
  accent: string;
}

export type SkillCategory =
  | "language"
  | "frontend"
  | "backend"
  | "infrastructure"
  | "visualization"
  | "observability";

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  proficiency: 1 | 2 | 3 | 4 | 5;
  relatedSkills: string[];
}

export interface CaseStudy {
  id: string;
  index: string;
  client: string;
  industry: string;
  timeToResolve: string;
  quote: string;
  problem: string;
  actions: string;
  outcome: string;
  techUsed: string[];
  impact: Array<{ metric: string; delta: string }>;
}
