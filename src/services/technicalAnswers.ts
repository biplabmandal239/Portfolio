import type { PortfolioChatbotProfile } from '../types/chatbot';

const AI =
  /\b(ai|a\.i|artificial intelligence|gen[ -]?ai|llms?|generative ai|scout ?sage|sage|machine learning|ml|nlp|chatbots?)\b/;
const LIVE =
  /\b(sse|server[ -]?sent[ -]?events?|real[ -]?time|live updates?|event stream(?:ing)?)\b/;
const WEB =
  /\b(modern web|web (?:development|apps?|applications?|solutions?)|front[ -]?end (?:experience|work))\b/;
const PROVIDER =
  /\b(gemini|openai|chatgpt|gpt|anthropic|claude|llama|langchain|pytorch|tensorflow)\b/;
const MODEL =
  /\b(models?|training|train(?:ed)?|fine[ -]?tun\w*|backend|back[ -]end|provider|rag|embeddings?|vector database)\b/;
export const TECH_FOLLOW_UP =
  /^(?:and |but |so )?(?:how (?:does (?:it|that) work|did he (?:do|implement|build|integrate) (?:it|that))|what (?:did he do|was his role|does it do)|give (?:me )?an example|tell me more|explain (?:it|more)|more details?)\s*[?.!]*$/;

export function followsTechnicalTopic(question: string, topic: string) {
  return TECH_FOLLOW_UP.test(question) && (AI.test(topic) || LIVE.test(topic));
}

// Answer common technical questions from the same verified facts supplied to the model.
export function technicalAnswer(
  question: string,
  previous: string,
  profile: PortfolioChatbotProfile
): string | null {
  const facts = profile.expertise;
  const followUp = followsTechnicalTopic(question, previous);
  const topic = followUp ? previous : question;
  const asksAI =
    AI.test(topic) ||
    (/\b(ai|sage)\b/.test(previous) &&
      /\b(what about|how about)\s+(his |the )?(integration|frontend)\b/.test(question));
  const asksLive = LIVE.test(topic);
  const aboutModel = MODEL.test(question) || /\b(?:which|what) (?:ai )?api\b/.test(question);
  const aboutProvider = PROVIDER.test(question);
  const modelFollowUp =
    aboutModel &&
    (AI.test(previous) || question.includes('agscout') || /\b(llms?|model)\b/.test(question));
  if (
    /\b(education|cv|resume|contact|salary|github|linkedin)\b/.test(question) &&
    !asksAI &&
    !asksLive &&
    !aboutProvider
  )
    return null;

  if (!asksAI && !asksLive && !aboutProvider && !modelFollowUp) {
    if (
      /\b(list|show|which|all|what)\b/.test(question) &&
      /\bweb (apps?|applications?|projects?)\b/.test(question) &&
      !/\b(agscout|simpvault|ssuites|mobile)\b/.test(question)
    ) {
      const projects = profile.projects
        .filter((p) => p.category === 'Web App')
        .map((p) => '- **' + p.title + '** — ' + p.description);
      return [profile.description, ...projects].join('\n');
    }
    if (WEB.test(question) && !/\b(agscout|simpvault|ssuites|mobile)\b/.test(question)) {
      return profile.description;
    }
    return null;
  }

  if (/\b(ssuites|simpvault)\b/.test(topic) && !topic.includes('agscout')) {
    return 'The portfolio documents AI integration and live updates in AgScout. It does not confirm that work for SSuites or SimpVault.';
  }
  if (/\b(ios|iphone|ipad|android)\b/.test(topic) && !/\bweb\b/.test(topic)) {
    return 'Biplab’s Scout SAGE integration and SSE work are documented for the AgScout web app. His iOS work covered offline support, work orders, maps, and field notes.';
  }
  if (/\b(how many|years? of|percentage|metrics?|accuracy|users? count|latency)\b/.test(question)) {
    return (
      'The portfolio does not give a separate duration or performance figures for this work. ' +
      (asksLive ? facts.sse : facts.frontend)
    );
  }
  if (
    aboutProvider ||
    modelFollowUp ||
    (asksAI && (aboutModel || /\b(machine learning|ml|nlp|llms?)\b/.test(question)))
  ) {
    return [facts.frontend, facts.scope].join('\n');
  }
  if (
    asksLive &&
    /\b(chat|answers?|tokens?|sage|ai)\b/.test(question) &&
    /\b(stream(?:ed|ing)?|via|for|over|using|through|responses?)\b/.test(question) &&
    !/\b(and|also)\b|&/.test(question)
  ) {
    return (
      facts.sse + '\nThe project details do not specify whether SAGE used SSE to stream answers.'
    );
  }

  const lines: string[] = [];
  if (asksAI) {
    lines.push(facts.frontend, facts.sage);
    if (/\b(skills?|experience|expertise|stack|technologies)\b/.test(question)) {
      lines.push('His frontend stack on AgScout includes React, TypeScript, Redux, and GraphQL.');
    }
    if (/\b(example|use case|how does|how can)\b/.test(question)) {
      lines.push(
        'For example, a grower might ask, “What could explain the differences I’m seeing between two vineyard blocks?”'
      );
    }
  }
  if (asksLive || (asksAI && /\b(skills?|experience|expertise)\b/.test(question)))
    lines.push(facts.sse);
  if (/\boffline\b/.test(topic)) lines.push(facts.offline);
  return lines.join('\n') || null;
}
