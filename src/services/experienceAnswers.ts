import type { PortfolioChatbotProfile } from '../types/chatbot';
import { formatElapsed, indiaTime, units, type Unit } from './duration';

const JOB =
  /\b(experience|exp|career|work(?:ing|ed)?|job|company|simpsoft|tenure|joined|employment|industry|professional)\b/;
const AGE = /\b(age|how old|dob|born|birthday|date of birth)\b/;
const AMOUNT = /\b(how (?:much|long|many)|total|duration|tenure|calculate|convert|length of)\b/;
const OTHER_TOPIC =
  /\b(agscout|ssuites|simpvault|projects?|ai|sage|sse|server.sent events|react|typescript|javascript|node|python|android|ios|frontend|backend|mobile|education|school|bca|mca)\b/;
const ROLE =
  /\b(staff (?:software )?engineer|current (?:role|title|position)|promotion|promoted|associate software developer)\b/;

function requestedUnits(text: string): Unit[] {
  const words =
    text
      .replace(/\byrs?\b/g, 'years')
      .replace(/\b(?:moth|mnth|monht|mont|mo)s?\b/g, 'months')
      .replace(/\bhrs?\b/g, 'hours')
      .replace(/\b(?:min|munite|minite|minut)s?\b/g, 'minutes')
      .match(/\b(?:year|month|day|hour|minute)s?\b/g) ?? [];
  return units.filter((unit) => words.some((word) => word.startsWith(unit)));
}

export function durationFollowUp(text: string) {
  if (JOB.test(text) || AGE.test(text) || OTHER_TOPIC.test(text) || ROLE.test(text)) return false;
  if (/\b(?:which|what|current) (?:year|month|day)\b|\b\d+\b/.test(text)) return false;
  return requestedUnits(text).length > 0 || /^(?:and )?how (?:long|much time)\s*[?.!]*$/.test(text);
}

export const dateLabel = (date: Date, clock = false) =>
  date.toLocaleString('en-GB', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    ...(clock && { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
  }) + (clock ? ' IST' : '');

// Both joining date and birthday are known to the day, not to the minute.
function describe(startText: string, end: Date, requested: Unit[]) {
  const start = new Date(startText);
  if (!(start <= end)) return 'I can’t verify the date range.';
  const clock = requested.includes('hour') || requested.includes('minute');
  const total = formatElapsed(start, end, requested);
  const note = clock ? ' I counted from midnight IST because the exact start time is unknown.' : '';
  return '**' + total + '** from ' + dateLabel(start) + ' to ' + dateLabel(end, clock) + '.' + note;
}

export function experienceAnswer(
  question: string,
  topic: string,
  profile: PortfolioChatbotProfile,
  now = new Date()
): string | null {
  const requested = requestedUnits(question);
  const followUp = durationFollowUp(question);
  const subject = followUp ? topic : question;
  const job = profile.experiences[0];
  if (
    job &&
    !ROLE.test(subject) &&
    !OTHER_TOPIC.test(subject) &&
    /\b(joining date|date of joining|when did (?:he|biplab|you) join|when did (?:he|biplab|you) start working)\b/.test(
      question
    )
  ) {
    return 'Biplab joined ' + job.company + ' on ' + dateLabel(new Date(job.startedAt)) + '.';
  }
  if (!followUp && !AMOUNT.test(question) && !requested.length) return null;
  if (/\b(which|what|current) (year|month|day)\b/.test(question)) return null;
  if (OTHER_TOPIC.test(subject) && !AGE.test(subject)) {
    if (!followUp) return null;
    return 'Which period should I convert? Please specify the start and end dates.';
  }
  const end = indiaTime(now);
  if (AGE.test(subject)) {
    if (!requested.length) return null;
    return 'Biplab’s age\n' + describe(profile.background.dateOfBirth, end, requested);
  }
  if (!JOB.test(subject) && !ROLE.test(subject)) {
    return followUp
      ? 'Do you mean Biplab’s work experience, his age, or a project timeline?'
      : null;
  }
  if (!job) return null;
  if (ROLE.test(subject)) {
    return (
      'Biplab joined ' +
      job.company +
      ' on ' +
      dateLabel(new Date(job.startedAt)) +
      '. His promotion date isn’t listed, so I can’t confirm the duration of that role.'
    );
  }
  if (
    /\b(hours? (?:did|does|has) he work|billable|hours? worked|working (?:hours?|days?)|workdays?)\b/.test(
      question
    )
  ) {
    return 'The portfolio lists employment dates, but it does not include timesheets or working hours.';
  }
  const breakdown: Unit[] =
    !requested.length ||
    (requested.length === 1 &&
      requested[0] === 'year' &&
      !/\b(full|completed|whole)\b/.test(question))
      ? ['year', 'month']
      : requested;
  return 'Biplab’s time at ' + job.company + '\n' + describe(job.startedAt, end, breakdown);
}
