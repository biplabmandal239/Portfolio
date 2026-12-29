import type { PortfolioChatbotProfile } from '../types/chatbot';
import { elapsed, indiaTime } from './duration';

const BIRTH_DATE =
  /\b(birth[ -]?(?:date|day|year)|(?:date|year) of birth|d\.?o\.?b|(?:when|what year|which year|what date) .*born)\b/;
const BIRTHPLACE = /\b(birthplace|place of birth|where .*born)\b/;
const CATEGORY =
  /\b(?:his|your|biplab(?: mandal)?['’]s|social|reservation|general) category\b(?! of)|\b(?:what|which) category (?:is|does) (?:he|biplab)\b|^(?:category|is (?:he|biplab) general)[?.! ]*$/;
const RELIGION = /\b(religion|religious affiliation|faith|hindu|hinduism)\b/;
const MARITAL_STATUS =
  /\b(marital status|marriage status|relationship status|married|unmarried|(?:he|biplab(?: mandal)?|you) (?:still )?single)\b|^single[?.! ]*$/;
const HOMETOWN =
  /\b(home[ -]?town|home (?:city|district)|native (?:place|town)|where (?:is|are|does|do) (?:biplab(?: mandal)?|he|you) (?:originally )?(?:come from|from|belong))\b/;
const CLASS_10 = /\b(10th|class ?(?:10|x)|grade 10|madhyamik|harda|ramkrishna)\b/;
const CLASS_12 =
  /\b(12th|class ?(?:12|xii)|grade 12|higher secondary|h\.?s|silver jubilee|special subject|first class)\b/;
const SCHOOL = /\b(schools?|schooling|secondary education)\b/;
const DEGREES = /\b(degrees?|college|university|mca|bca|graduation)\b/;
const EDUCATION =
  /\b(education|educational background|academic background|qualifications?|study|studied|studies)\b/;
export const EDUCATION_FOLLOW_UP =
  /^(?:and )?(?:when|where|(?:which|what) (?:year|school|college|university)|(?:when|where|(?:in )?which year) did he (?:study|graduate|pass(?: out)?)|(?:(?:what|which) (?:was )?(?:his )?)?(?:special subject|subject|grades?|marks|percentage|result|cgpa)|tell me more)\s*[?.!]*$/;

export function backgroundAnswer(
  question: string,
  topic: string,
  profile: PortfolioChatbotProfile,
  today = new Date()
): string | null {
  const { dateOfBirth, hometown, class10, class12 } = profile.background;
  const lines: string[] = [];
  const previous = EDUCATION_FOLLOW_UP.test(question) ? topic : '';
  const previousTenth = CLASS_10.test(previous);
  const previousTwelfth = CLASS_12.test(previous);
  const previousBirth = BIRTH_DATE.test(previous);
  const schoolFollowUp = previousTenth !== previousTwelfth && !previousBirth;
  const birthYearFollowUp =
    previousBirth &&
    !previousTenth &&
    !previousTwelfth &&
    !SCHOOL.test(previous) &&
    /year/.test(question);

  if (previousTenth && previousTwelfth && !previousBirth) {
    return 'Do you mean Class 10 or Class 12?';
  }
  const degreeTopic = /\b(mca|bca)\b/.test(question) ? question : previous;
  const matchingDegrees = profile.education.filter((item) => {
    const abbreviation = item.degree.match(/\((\w+)\)/)?.[1].toLowerCase();
    return abbreviation && degreeTopic.includes(abbreviation);
  });
  if (matchingDegrees.length === 1 && !CLASS_10.test(question) && !CLASS_12.test(question)) {
    const item = matchingDegrees[0];
    if (/\b(grade|grades|marks|result|percentage|cgpa)\b/.test(question)) {
      return 'Biplab earned ' + item.grade + ' in his ' + item.degree + '.';
    }
    return item.degree + ' from ' + item.school + ' (' + item.date + ', ' + item.grade + ')';
  }
  if (
    previous &&
    (EDUCATION.test(previous) || SCHOOL.test(previous) || DEGREES.test(previous)) &&
    !schoolFollowUp &&
    !previousBirth &&
    /\b(year|when|where|result|grade|marks)\b/.test(question)
  ) {
    return 'Do you mean Class 10, Class 12, his BCA, or his MCA?';
  }
  const birthday = new Date(dateOfBirth);

  if (BIRTH_DATE.test(question) || birthYearFollowUp) {
    const date = birthday.toLocaleDateString('en-GB', {
      timeZone: 'UTC',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
    lines.push(`${profile.name} was born on ${date}.`);
  }
  if (/\b(age|how old)\b/.test(question)) {
    lines.push(`Biplab is ${elapsed(birthday, indiaTime(today), ['year']).year} years old.`);
  }
  if (BIRTHPLACE.test(question)) {
    lines.push('Biplab has not shared his birthplace.');
  }

  const tenth = CLASS_10.test(question) || (schoolFollowUp && previousTenth);
  const twelfth = schoolFollowUp ? previousTwelfth : CLASS_12.test(question);
  if (tenth && !twelfth && /\b(subject|grade|marks|percentage|result)\b/.test(question)) {
    return 'Biplab has not shared that detail for Class 10.';
  }
  if (twelfth && !tenth && /\b(when|year|date)\b/.test(question)) {
    return 'Biplab has not shared his Class 12 passing year.';
  }
  const bothSchools = SCHOOL.test(question) && !tenth && !twelfth;
  const degrees = DEGREES.test(question);
  const allEducation = EDUCATION.test(question) && !bothSchools && !tenth && !twelfth && !degrees;
  if (HOMETOWN.test(question) || question.includes('from ' + hometown.toLowerCase())) {
    lines.push(`Biplab’s hometown is ${hometown}.`);
  }
  const asksCaste = /\bcaste\b/.test(question);
  if (asksCaste || CATEGORY.test(question)) {
    lines.push(`Biplab lists his category as ${profile.background.category}.`);
    if (asksCaste) lines.push('He has not specified a caste.');
  }
  if (RELIGION.test(question)) lines.push(`Biplab is ${profile.background.religion}.`);
  if (MARITAL_STATUS.test(question)) {
    lines.push(`Biplab is ${profile.background.maritalStatus.toLowerCase()}.`);
  }
  if (allEducation || bothSchools || tenth) lines.push(class10);
  if (allEducation || bothSchools || twelfth) lines.push(class12);
  if (allEducation || degrees) {
    for (const item of profile.education.slice().reverse()) {
      lines.push(`${item.degree} from ${item.school} (${item.date}, ${item.grade})`);
    }
  }
  return lines.join('\n') || null;
}
