export interface SocialLinks {
  github: string;
  resume: string;
  linkedin: string;
  twitter: string;
  insta: string;
  facebook: string;
}

export interface BioData extends SocialLinks {
  name: string;
  title: string;
  description: string;
}

export interface SkillItem {
  name: string;
}

export interface SkillCategory {
  title: string;
  skills: SkillItem[];
  example?: string;
}

export interface ExperienceItem {
  id: number;
  img: string;
  role: string;
  company: string;
  startedAt: string;
  date: string;
  desc: string;
  skills: string[];
  doc?: string;
}

export interface EducationItem {
  id: number;
  img: string;
  school: string;
  date: string;
  grade: string;
  desc: string;
  degree: string;
}

export interface ProjectMember {
  img: string;
  name: string;
  github: string;
  linkedin: string;
}

export type ProjectCategory = 'Web App' | 'Android App' | 'iOS App' | 'Machine Learning';

export const isMobileApp = (category: ProjectCategory) =>
  category === 'iOS App' || category === 'Android App';

export interface ProjectItem {
  id: number;
  title: string;
  date?: string;
  description: string;
  image: string | [string, string];
  imageAlt?: string;
  imageLayout?: 'photo' | 'logo';
  tags: string[];
  category: ProjectCategory;
  showCodeButton: boolean;
  github: string;
  webapp: string;

  contributions: string[];
  member?: ProjectMember[];
}

export interface TimelineItem {
  year: number;
  text: string;
}

export interface ProjectModalState {
  state: boolean;
  project: ProjectItem | null;
}
