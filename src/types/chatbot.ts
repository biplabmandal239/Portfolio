import type { expertise } from '../data/expertise';
import { EducationItem, ExperienceItem, ProjectItem, SkillCategory } from './portfolio';

export type ChatRole = 'user' | 'assistant';

type ChatAction = 'resume' | 'contact';

export interface ChatbotMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: string;
  action?: ChatAction;
}

export interface ChatbotReply {
  text: string;
  action?: ChatAction;
}

export interface PortfolioChatbotProfile {
  name: string;
  title: string;
  description: string;

  location: string;
  background: {
    dateOfBirth: string;
    hometown: string;
    category: string;
    religion: string;
    maritalStatus: string;
    class10: string;
    class12: string;
  };
  cvDownloadPath: string;
  socialLinks: {
    github: string;
    linkedin: string;
    twitter: string;
    facebook: string;
  };
  expertise: typeof expertise;
  skills: SkillCategory[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
  guidance: {
    portfolioFocusMessage: string;
    greetingMessage: string;
  };
}

export interface GeminiTextPart {
  text: string;
}

export interface GeminiContent {
  role: 'user' | 'model';
  parts: GeminiTextPart[];
}

export interface GeminiCandidate {
  content?: {
    parts?: GeminiTextPart[];
  };
}

export interface GeminiErrorResponse {
  error?: {
    message?: string;
  };
}

export interface GeminiGenerateContentResponse extends GeminiErrorResponse {
  candidates?: GeminiCandidate[];
}
