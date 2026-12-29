// Exercise the portfolio's local answers without loading an API key or sending requests.
import assert from 'node:assert/strict';
import { testDurations } from './test-duration.mjs';
import { createServer } from 'vite';

const server = await createServer({
  configFile: false,
  envFile: false,
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
  appType: 'custom'
});

try {
  const { getChatbotReply } = await server.ssrLoadModule('/src/services/geminiChatbot.ts');
  const { backgroundAnswer } = await server.ssrLoadModule('/src/services/backgroundAnswers.ts');
  const { chatbotProfile } = await server.ssrLoadModule('/src/data/chatbotProfile.ts');
  await testDurations(server, chatbotProfile);
  const { parseReply } = await server.ssrLoadModule('/src/components/Chatbot/replyLinks.ts');
  const links = (text, reserved) =>
    parseReply(text, reserved)
      .flatMap((line) => line.parts)
      .filter((part) => typeof part !== 'string');
  const { linkedin, github } = chatbotProfile.socialLinks;
  const both = await getChatbotReply('Give me his LinkedIn and GitHub links', [], chatbotProfile);
  assert.deepEqual(links(both.text), [
    { href: linkedin, label: 'LinkedIn profile' },
    { href: github, label: 'GitHub profile' }
  ]);
  const repeated =
    '[' +
    linkedin +
    ']\n(' +
    linkedin +
    ')\n' +
    linkedin.slice(0, -1) +
    '\n[' +
    github +
    '](' +
    github +
    ')\n' +
    github +
    '/';
  assert.deepEqual(
    links(repeated).map((l) => l.href),
    [linkedin, github]
  );
  assert.equal(parseReply(repeated).length, 2);
  assert.deepEqual(links('**[GitHub](' + github + ')**.'), [{ href: github, label: 'GitHub' }]);
  assert.deepEqual(links(github, github), []);
  assert.deepEqual(links('[unsafe](javascript:alert(1)) data:text/html,fake'), []);
  assert.deepEqual(
    links('https://example.com/view?id=1, https://example.com/view?id=2.').map((l) => l.href),
    ['https://example.com/view?id=1', 'https://example.com/view?id=2']
  );
  assert.equal(links('Visit www.example.com or <https://www.example.com/>.').length, 1);
  const privateToChat =
    /1999|Jhargram|Harda Ramkrishna|Silver Jubilee|Hindu|category as General|Biplab is single/i;
  assert.doesNotMatch(JSON.stringify(chatbotProfile.education), privateToChat);
  for (const question of [
    'does he build single-page apps?',
    'what category of projects?',
    'general skills'
  ]) {
    assert.equal(backgroundAnswer(question, '', chatbotProfile), null, question);
  }
  assert.match(
    backgroundAnswer('how old is he?', '', chatbotProfile, new Date('2027-04-01T23:59:59+05:30')),
    /27 years old/
  );
  assert.match(
    backgroundAnswer('how old is he?', '', chatbotProfile, new Date('2027-04-02T00:00:00+05:30')),
    /28 years old/
  );
  const generalQuestions = [
    'Tell me about Biplab',
    'What are his core skills?',
    'Tell me about his work experience',
    'Tell me about his web development experience'
  ];
  for (const question of generalQuestions) {
    const reply = await getChatbotReply(question, [], chatbotProfile);
    assert.doesNotMatch(reply.text, /Scout SAGE|Server-Sent Events|\bSSE\b/i, question);
    assert.doesNotMatch(reply.text, privateToChat, question);
  }
  const cases = [
    [
      'Is Biplab a good fit for a front-end developer role?',
      /good match.*React.*TypeScript.*SSuites.*AgScout/s
    ],
    [
      'Is he suitable for a front end position requiring Angular?',
      /does not confirm experience with \*\*Angular/
    ],
    ['We are hiring a React Native developer', /React Native.*Android.*iOS/s],
    [
      'Is he a good fit for a frontend job requiring 5 years of React?',
      /does not give a separate duration/
    ],
    ['I have a job. Is he good for this?', /What role are you hiring for\?/],
    ['What are his AI skills?', /Scout SAGE.*frontend.*React.*Server-Sent Events/s],
    ['Tell me about your AI experience', /Scout SAGE.*vineyard/s],
    ['How did Biplab integrate AI?', /Scout SAGE.*frontend/s],
    ['What are his core skills?', /Frontend:.*React.*Backend & data:.*Node\.js/s],
    ['What does Scout SAGE do?', /field observations/],
    ['Where did he use SSE?', /Server-Sent Events.*AgScout/s],
    ['What is his experience with server sent events?', /pushes updates/],
    ['Does he do real-time web development?', /SSE/],
    ['Explain AI integration and SSE', /Scout SAGE.*Server-Sent Events/s],
    ['What modern web applications has he worked on?', /TypeScript.*AgScout.*Scout SAGE/s],
    ['Did he train the AI model?', /not specified/],
    ['Did he use Gemini to build SAGE?', /not specified/],
    ['Did he stream SAGE responses using SSE?', /do not specify/],
    ['How many years of AI experience does he have?', /does not give/],
    ['What did he build in AgScout?', /Scout SAGE.*SSE.*offline/s],
    ['What did he build on AgScout iOS?', /offline.*field notes/is],
    ['Tell me about SSuites', /calendar/],
    ['Which mobile apps has he worked on?', /SimpVault.*SSuites.*AgScout/s],
    ['What is his date of birth?', /2 April 1999/],
    ['When is your birthday?', /2 April 1999/],
    ['When was Biplab born?', /2 April 1999/],
    ['DOB and hometown?', /2 April 1999.*Jhargram/s],
    ['What is his category?', /^Biplab lists his category as General\.$/],
    ['Which category does Biplab belong to?', /category as General/],
    ['What is his caste?', /General.*not specified a caste/s],
    ['What is his religion?', /^Biplab is Hindu\.$/],
    ['Is he Hindu?', /Hindu/],
    ['Is Biplab married?', /^Biplab is single\.$/],
    ['Is he single?', /^Biplab is single\.$/],
    ['What are his category, religion and marital status?', /General.*Hindu.*single/s],
    ['Where is Biplab Mandal from?', /hometown is Jhargram/],
    ['What is your home town?', /Jhargram/],
    ['Where was he born?', /has not shared his birthplace/],
    ['Where?', /birthplace.*hometown.*based.*\?$/, undefined, 'When was he born?'],
    ['where ?', /birthplace.*hometown.*based.*\?$/],
    ['WHERE   ??', /birthplace.*hometown.*based.*\?$/, undefined, 'How old is he?'],
    ['Where exactly?', /birthplace.*hometown.*based.*\?$/],
    ['When?', /Which date.*\?/],
    ['Which year?', /Which date.*\?/, undefined, 'What projects did he build?'],
    ['What year is it?', /current year is \d{4}/],
    ['Which year?', /1999/, undefined, 'What is his date of birth?'],
    ['Which year?', /Class 10 or Class 12\?$/, undefined, 'Tell me about his 10th and 12th'],
    ['Born?', /when.*where.*\?$/],
    ['What about that?', /rephrase.*\?$/],
    ['???', /rephrase.*\?$/],
    ['Which school?', /Harda Ramkrishna.*Silver Jubilee/s, undefined, 'What is his DOB?'],
    ['What is his home address?', /contact form/, 'contact'],
    ['Which school did he attend?', /Harda Ramkrishna.*2018.*Kharagpur Silver Jubilee/s],
    ['Where did Biplab pass Class 10?', /Harda Ramkrishna High School.*Jhargram district.*2018/],
    ['Where did he complete his Madhyamik?', /Class 10.*2018/],
    ['Which year?', /2018/, undefined, 'Where did he pass his 10th?'],
    [
      'Tell me about his HS',
      /Class 12.*Kharagpur Silver Jubilee High School.*first class.*Computer/
    ],
    ['What was his special subject in higher secondary?', /Computer was his special subject/],
    [
      'What year?',
      /has not shared his Class 12 passing year/,
      undefined,
      'Where did he pass Class XII?'
    ],
    ['Tell me about his education', /Class 10.*Class 12.*Vidyasagar/s],
    ['Where does Biplab work?', /Simpsoft/],
    ['What is his designation?', /Staff Software Engineer/],
    ['What was his previous position?', /Associate Software Developer/],
    ['Where is he based?', /India/],
    ['Download his resume', /CV/, 'resume'],
    ['How can I contact Biplab?', /contact form/, 'contact'],
    ['Give me an example', /grower might ask/, undefined, 'What is Scout SAGE?'],
    ['Which API did he use?', /not specified/, undefined, 'What is his AI work?']
  ];
  const history = [];
  let conversationTurns = 0;
  async function ask(question) {
    const reply = await getChatbotReply(question, history, chatbotProfile);
    conversationTurns++;
    history.push({ role: 'user', content: question }, { role: 'assistant', content: reply.text });
    return reply.text;
  }
  assert.match(await ask('What is his date of birth?'), /2 April 1999/);
  const clarification = await ask('where ?');
  assert.match(clarification, /birthplace.*hometown.*\?$/);
  assert.doesNotMatch(clarification, /1999|April|Jhargram|India/);
  assert.match(await ask('his hometown'), /Jhargram/);
  assert.match(await ask('current location'), /India/);
  assert.match(await ask('birthplace'), /has not shared his birthplace/);

  async function conversation(...steps) {
    history.length = 0;
    for (const [question, expected] of steps) {
      const reply = await ask(question);
      assert.match(reply, expected, question + '\n' + reply);
    }
  }

  await conversation(
    ['Tell me about AgScout', /AgScout.*Web App/],
    ['What did he build there?', /work order/i],
    ['Which technologies did he use?', /AgScout.*React.*TypeScript/s],
    ['What about the iOS version?', /AgScout.*iOS App.*field notes/s],
    ['Can I get the link?', /apps.apple.com/],
    ['When?', /not listed separate dates/],
    ['What about the web version?', /AgScout.*Web App/],
    ['Since when?', /May 2025/]
  );
  await conversation(
    ['Which mobile apps has he worked on?', /SimpVault.*SSuites.*AgScout/s],
    ['Tell me about the second one', /SSuites.*Android App/],
    ['Which technologies?', /SSuites.*React Native.*Axios/s],
    ['Tell me about SimpVault', /SimpVault.*Web App/],
    ['Which year?', /2023/],
    ['What was my last question?', /Which year\?/]
  );
  await conversation(
    ['Where did he pass Class 12?', /Silver Jubilee/],
    ['Which subject?', /Computer/],
    ['Which year?', /not shared his Class 12 passing year/],
    ['And his 10th?', /Harda Ramkrishna/],
    ['Where?', /Harda Ramkrishna/],
    ['When?', /2018/],
    ['What about his MCA?', /Vidyasagar/],
    ['What was his CGPA?', /8.71/],
    ['Which year?', /2023/],
    ['And BCA?', /Kharagpur College/],
    ['What percentage?', /88.2%/]
  );
  await conversation(
    ['Where does Biplab work?', /Simpsoft/],
    ['When did he join?', /April 2023/],
    ['What did he build there?', /React.*GraphQL/],
    ['What is his hometown?', /Jhargram/],
    ['Which year?', /Which date/]
  );
  await conversation(
    ['Tell me about Scout SAGE in AgScout', /Scout SAGE/],
    ['Give me an example', /grower might ask/],
    ['Which API did he use?', /not specified/]
  );
  await conversation(['What was my previous question?', /first question/]);
  await conversation(
    ['how much exorience have biplab in it', /Simpsoft.*years?.*months?/s],
    ['how many years ans moths ?', /Simpsoft.*years?.*months?/s],
    [
      'i have a fronted developer job , biplab is good for this ?',
      /good match.*React.*TypeScript.*dashboards.*offline sync/s
    ],
    ['What about Angular?', /does not confirm experience.*Angular/s],
    ['What is his current job?', /Staff Software Engineer.*Simpsoft/s]
  );
  await conversation(
    ['We have a frontend developer opening', /React.*TypeScript/s],
    ['Is he a good fit for this role?', /good match.*frontend/s],
    ['Where does he work?', /Simpsoft/]
  );
  await conversation(
    ['how much exorience have biplab in it', /Simpsoft.*years?.*months?/s],
    ['how many years ans moths ?', /Simpsoft.*years?.*months?/s],
    ['only months?', /Simpsoft.*months/s],
    ['days?', /Simpsoft.*days/s],
    ['hours?', /Simpsoft.*hours/s],
    ['and minutes?', /Simpsoft.*minutes/s],
    ['What is his age?', /years old/],
    ['in days?', /age.*days/s]
  );
  await conversation(
    ['Where did he pass his HS?', /Silver Jubilee/],
    ['What was his subject?', /Computer/],
    ['When did he pass out?', /not shared his Class 12/],
    ['What about Class 10?', /2018/],
    ['What was his result?', /not shared.*Class 10/],
    ['When did he pass?', /2018/]
  );
  await conversation(
    ['Tell me about his education', /Vidyasagar/],
    ['Which year?', /Class 10.*Class 12.*MCA\?/],
    ['Class 12', /not shared his Class 12 passing year/],
    ['Which school?', /Silver Jubilee/]
  );
  await conversation(
    ['What are his projects?', /SSuites/],
    ['Which technologies did he use?', /Which project/],
    ['SimpVault', /SimpVault.*React.*Node\.js.*Redux/s],
    ['What about Android?', /SimpVault.*Android App/s],
    ['Link?', /play.google.com/]
  );
  await conversation(
    ['Tell me about AgScout', /work order/i],
    ['What about Android?', /version is not listed/],
    ['What about iOS?', /iOS App/],
    ['Which tech stack?', /not specified the iOS technology stack/],
    ['What are his core skills?', /Backend & data/],
    ['Which year?', /Which date/]
  );

  for (const [question, expected, action, previous] of cases) {
    const history = previous ? [{ role: 'user', content: previous }] : [];
    const reply = await getChatbotReply(question, history, chatbotProfile);
    assert.match(reply.text, expected, question + '\n' + reply.text);
    assert.doesNotMatch(reply.text, /Gemini|@gmail\.com|undefined/i, question);
    assert.equal(reply.action, action, question);
  }
  console.log(
    cases.length +
      generalQuestions.length +
      ' portfolio checks and ' +
      conversationTurns +
      ' conversation turns passed'
  );
} finally {
  await server.close();
}
