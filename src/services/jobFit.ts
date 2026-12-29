import type { PortfolioChatbotProfile } from '../types/chatbot';

const FIT =
  /\b(good (?:fit|match|candidate|choice|for)|fit for|suitable|qualified|right (?:person|fit|candidate)|match (?:this|the|our)|hire (?:him|you|biplab))\b/;
const OPENING = /\b(job|role|opening|vacancy|position|developer|engineer)\b/;
const RECRUITING = /\b(hiring|recruiting|looking for|(?:i|we) (?:have|need|want|am looking for))\b/;
const FRONTEND =
  /\b(frontend|ui developer|react(?:\.js|js)?|next\.?js|typescript|angular|vue(?:\.js)?|svelte)\b/;
const MOBILE = /\b(react native|ios|android|mobile)\b/;
const BACKEND = /\b(back[ -]?end|node\.?js)\b/;
const FULL_STACK = /\bfull[ -]?stack\b/;
const OTHER_TECHNOLOGIES = [
  'Angular',
  'Vue',
  'Svelte',
  'Flutter',
  'Swift',
  'Kotlin',
  'Django',
  'Spring Boot'
];
const YEARS_REQUIRED = /\b\d+\+?\s*years?\b/;

function recruitingQuestion(text: string) {
  const vacancy = OPENING.test(text);
  const candidate = /\b(biplab|he|him|you|candidate)\b/.test(text);
  return (FIT.test(text) && (candidate || vacancy)) || (RECRUITING.test(text) && vacancy);
}

// Use professional evidence only. Company tenure cannot establish years with a
// particular technology, seniority, or suitability for unspecified requirements.
export function jobFitAnswer(question: string, topic: string, profile: PortfolioChatbotProfile) {
  const continuing =
    recruitingQuestion(topic) &&
    /^(?:(?:we (?:use|need|require)|what about|how about|and|mainly|mostly) )?(?:react|frontend|backend|full[ -]?stack|mobile|typescript|angular|vue|svelte|node|ios|android|flutter|swift|kotlin|django|spring boot)\b/.test(
      question
    );
  if (!recruitingQuestion(question) && !continuing) return null;

  const refersBack = /\b(this|that|it|the role|the job)\b/.test(question);
  const newRole = [FRONTEND, MOBILE, BACKEND, FULL_STACK].some((pattern) => pattern.test(question));
  const role = !newRole && refersBack && recruitingQuestion(topic) ? topic : question;
  const skills = profile.skills.flatMap((group) =>
    group.skills.map((skill) => skill.name.toLowerCase())
  );
  const missing = OTHER_TECHNOLOGIES.filter(
    (name) => role.includes(name.toLowerCase()) && !skills.includes(name.toLowerCase())
  );
  if (continuing && missing.length) {
    return (
      'His portfolio does not confirm experience with **' +
      missing.join(', ') +
      '**. Is that a requirement, or would related experience with another technology be useful?'
    );
  }
  const lines: string[] = [];

  if (MOBILE.test(role)) {
    lines.push(
      'Biplab has relevant **React Native** experience. He built Android screens for SSuites and SimpVault. On AgScout for iOS, he worked on offline support, work orders, maps, and field notes.'
    );
  } else if (FULL_STACK.test(role) || BACKEND.test(role)) {
    lines.push(
      'Biplab lists **Node.js, Express.js, and GraphQL**. His strongest project examples are building React interfaces and connecting them to REST and GraphQL APIs. For a backend-heavy role, ask him which services he designed and maintained.'
    );
  } else if (FRONTEND.test(role)) {
    lines.push(
      missing.length || YEARS_REQUIRED.test(role)
        ? 'Biplab’s documented frontend experience includes **React, TypeScript, and Redux**.'
        : 'Yes, Biplab’s experience is a good match for a **React and TypeScript frontend role**.'
    );
    lines.push('He builds reusable React components and connects them to REST and GraphQL APIs.');
    lines.push(
      '- **SSuites** — He built configurable dashboards, interactive charts, and form validation.'
    );
    lines.push('- **AgScout** — He built onboarding screens and offline sync for field teams.');
  }

  if (missing.length) {
    lines.push('His portfolio does not confirm experience with **' + missing.join(', ') + '**.');
  }
  if (!lines.length) {
    return 'What role are you hiring for? Share the main responsibilities and required technologies so I can compare them with Biplab’s work.';
  }
  if (YEARS_REQUIRED.test(role)) {
    lines.push('His portfolio does not give a separate duration for each technology.');
  } else if (!continuing && !missing.length) {
    lines.push('Which technologies and features are essential for your role?');
  }
  return lines.join('\n');
}
