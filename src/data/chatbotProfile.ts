import { expertise } from './expertise';
import { Bio, education, experiences, projects, skills } from './constants';
import { PortfolioChatbotProfile } from '../types/chatbot';

export const chatbotProfile: PortfolioChatbotProfile = {
  name: Bio.name,
  title: Bio.title,
  description: Bio.description,
  location: 'India',
  // Chat answers only. Keep these separate from the public education cards and CV.
  background: {
    dateOfBirth: '1999-04-02',
    hometown: 'Jhargram',
    category: 'General',
    religion: 'Hindu',
    maritalStatus: 'Single',
    class10: 'Biplab passed Class 10 at Harda Ramkrishna High School in Jhargram district in 2018.',
    class12:
      'He passed Class 12 (Higher Secondary) at Kharagpur Silver Jubilee High School with first class. Computer was his special subject.'
  },
  cvDownloadPath: Bio.resume,
  socialLinks: {
    github: Bio.github,
    linkedin: Bio.linkedin,
    twitter: Bio.twitter,
    facebook: Bio.facebook
  },
  expertise,
  skills,
  experiences,
  education,
  projects,
  guidance: {
    portfolioFocusMessage:
      'I am mainly designed to answer questions about Biplab Mandal, his portfolio, projects, skills, education, work experience, and contact details.',
    greetingMessage:
      'Hi! I can help you learn about Biplab Mandal, his skills, projects, education, work experience, and resume.'
  }
};
