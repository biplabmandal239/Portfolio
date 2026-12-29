import type { ChatbotMessage, PortfolioChatbotProfile } from '../types/chatbot';
import type { ProjectItem } from '../types/portfolio';
import { EDUCATION_FOLLOW_UP } from './backgroundAnswers';
import { dateLabel, durationFollowUp } from './experienceAnswers';
import { followsTechnicalTopic, TECH_FOLLOW_UP } from './technicalAnswers';

export function normalizeQuestion(text: string) {
  return text
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/\bag scout\b/g, 'agscout')
    .replace(/\bsimp? vault\b/g, 'simpvault')
    .replace(/\bs suites\b/g, 'ssuites')
    .replace(/\b(?:front[ -]end|fronted|fronend|frontent|frondend)\b/g, 'frontend')
    .replace(
      /\b(?:exorience|exerience|experiance|experince|expirience|expeirence|exprience)\b/g,
      'experience'
    )
    .replace(/résumé/g, 'resume');
}

const RECALL =
  /\b(?:what (?:did i (?:just )?ask|was my (?:last|previous) question)|repeat my (?:last|previous) question)\b/;
const DATE_OR_PLACE =
  /^(?:and )?(?:where|when|since when|when exactly|which year|what year)\s*[?.!]*$/;
const PROJECT_CHOICE = 'Which project do you mean — AgScout, SSuites, or SimpVault?';
const PROJECT_FOLLOW_UP =
  /\b(there|on it|for it|in it|this (?:app|project)|that (?:app|project)|its|stack|tools|technologies|tech|features|contributions|responsibilities|link|url|platform|version|offline|maps|work orders|what did he (?:build|use|develop|implement)|what skills did he use)\b/;
const VERSION = /\b(web|mobile|android|ios|iphone|ipad)\b/;
const JOB =
  /\b(simpsoft|employer|job|company|career|designation|work experience|where does .*work|who does .*work for|(?:current|his) (?:role|position))\b/;
const JOB_FOLLOW_UP =
  /\b(when did he (?:join|start)|his responsibilities|what does he do there|what did he (?:do|build) there|his role there|what about before|previous (?:role|position))\b/;

function namedProjects(text: string, projects: ProjectItem[]) {
  return projects.filter((p) => text.includes(p.title.toLowerCase()));
}

function projectReference(text: string, topic: string, answer: string, projects: ProjectItem[]) {
  if (namedProjects(text, projects).length || followsTechnicalTopic(text, topic)) return '';
  const ordinal = /\b(first|second|third|last) (?:one|project|app)\b/.exec(text);
  if (ordinal) {
    const options = projects
      .map((p) => ({ project: p, index: answer.indexOf(p.title + ' (' + p.category) }))
      .filter((entry) => entry.index >= 0)
      .sort((a, b) => a.index - b.index);
    const index = ['first', 'second', 'third'].indexOf(ordinal[1]);
    const choice = options[index === -1 ? options.length - 1 : index]?.project;
    if (choice) return normalizeQuestion(choice.title + ' ' + choice.category);
  }
  const platformChange =
    /^(?:(?:what about|how about|and|on) )?(?:the )?(?:web|mobile|android|ios|iphone|ipad)\b/.test(
      text
    );
  const asksProject = PROJECT_FOLLOW_UP.test(text) || platformChange;
  if (!asksProject && !DATE_OR_PLACE.test(text) && !TECH_FOLLOW_UP.test(text)) return '';
  if (
    /\b(his (?:core |overall )?skills|education|school|college|university|mca|bca|resume|cv|contact|company|job|birthday|hometown|previous role|linkedin|github|projects|apps)\b/.test(
      text
    )
  )
    return '';

  let matches = namedProjects(topic, projects);
  if (!matches.length && asksProject) matches = namedProjects(answer.toLowerCase(), projects);
  if (!matches.length || matches.some((p) => p.title !== matches[0].title)) return '';
  const platform = VERSION.exec(text)?.[0] ?? VERSION.exec(topic)?.[0] ?? 'web';
  return matches[0].title.toLowerCase() + ' ' + platform;
}

// A short answer to our clarification supplies the subject of the pending question.
function completeQuestion(
  text: string,
  answer: string,
  lastQuestion: string,
  projects: ProjectItem[]
) {
  const selection = text.replace(/[?.!]+$/, '');
  if (
    answer === PROJECT_CHOICE &&
    namedProjects(selection, projects).length &&
    selection.split(' ').length <= 2
  ) {
    return selection + ' ' + normalizeQuestion(lastQuestion);
  }
  if (
    answer.startsWith('Do you mean Class 10') &&
    /^(class ?(?:10|12)|10th|12th|mca|bca)$/.test(selection)
  ) {
    return selection + ' ' + normalizeQuestion(lastQuestion);
  }
  return text;
}

// Reconstruct the subject from the current chat. A new question replaces it unless
// it refers back to the same subject. No state is shared between visitors or chats.
export function conversationContext(
  question: string,
  history: ChatbotMessage[],
  profile: PortfolioChatbotProfile
) {
  let topic = '';
  let lastQuestion = '';
  let answer = '';
  for (const message of history) {
    if (message.role === 'assistant') {
      answer = message.content;
      continue;
    }
    const text = completeQuestion(
      normalizeQuestion(message.content),
      answer,
      lastQuestion,
      profile.projects
    );
    lastQuestion = message.content;
    const project = projectReference(text, topic, answer, profile.projects);
    answer = '';
    if (project) {
      topic = project;
    } else if (
      !EDUCATION_FOLLOW_UP.test(text) &&
      !TECH_FOLLOW_UP.test(text) &&
      !DATE_OR_PLACE.test(text) &&
      !durationFollowUp(text) &&
      !RECALL.test(text) &&
      !(JOB.test(topic) && JOB_FOLLOW_UP.test(text))
    ) {
      topic = text;
    }
  }
  const resolved = completeQuestion(question, answer, lastQuestion, profile.projects);
  const project = projectReference(resolved, topic, answer, profile.projects);
  return { topic, lastQuestion, project, answer, resolved };
}

export function conversationAnswer(
  question: string,
  context: ReturnType<typeof conversationContext>,
  profile: PortfolioChatbotProfile
) {
  const { topic, lastQuestion, project, answer } = context;
  if (RECALL.test(question)) {
    return lastQuestion
      ? 'You asked “' + lastQuestion + '”'
      : 'This is the first question in this chat.';
  }
  if (project) return null;
  if (
    PROJECT_FOLLOW_UP.test(question) &&
    !namedProjects(question, profile.projects).length &&
    !/\b(resume|cv|contact|github|linkedin|skills|education)\b/.test(question) &&
    new Set(namedProjects(answer.toLowerCase(), profile.projects).map((p) => p.title)).size > 1
  ) {
    return PROJECT_CHOICE;
  }
  if (
    JOB.test(topic) &&
    (DATE_OR_PLACE.test(question) || TECH_FOLLOW_UP.test(question) || JOB_FOLLOW_UP.test(question))
  ) {
    const job = profile.experiences[0];
    if (!job) return null;
    if (/\b(when|year|join|start)\b/.test(question)) {
      return 'Biplab joined ' + job.company + ' on ' + dateLabel(new Date(job.startedAt)) + '.';
    }
    if (/\b(do|build|responsibilities|more)\b/.test(question)) {
      return 'Biplab on his work at ' + job.company + '\n“' + job.desc + '”';
    }
    if (/\b(where|role there)\b/.test(question)) {
      return 'Biplab works at ' + job.company + ' as a ' + job.role + '.';
    }
  }
  return null;
}
