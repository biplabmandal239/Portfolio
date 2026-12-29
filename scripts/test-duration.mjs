import assert from 'node:assert/strict';

export async function testDurations(server, profile) {
  const { elapsed, formatElapsed, indiaTime, units } = await server.ssrLoadModule(
    '/src/services/duration.ts'
  );
  const { experienceAnswer } = await server.ssrLoadModule('/src/services/experienceAnswers.ts');
  const { normalizeQuestion } = await server.ssrLoadModule('/src/services/conversation.ts');
  const instant = new Date('2026-12-29T16:24:00+05:30');
  const end = indiaTime(instant);
  assert.equal(end.toISOString(), '2026-12-29T16:24:00.000Z');
  const start = new Date('2023-04-02T09:30:00Z');
  assert.deepEqual(elapsed(start, end, units), { year: 3, month: 8, day: 27, hour: 6, minute: 54 });
  for (const [unit, total] of Object.entries({
    year: 3,
    month: 44,
    day: 1367,
    hour: 32814,
    minute: 1968894
  })) {
    assert.equal(elapsed(start, end, [unit])[unit], total);
  }
  assert.equal(
    formatElapsed(start, end, ['day', 'hour', 'minute']),
    '1,367 days, 6 hours, and 54 minutes'
  );
  assert.equal(formatElapsed(new Date('2024-02-28'), new Date('2024-03-01'), ['hour']), '48 hours');
  assert.equal(formatElapsed(new Date('2023-02-28'), new Date('2023-03-01'), ['day']), '1 day');
  assert.equal(
    formatElapsed(new Date('2024-01-31'), new Date('2024-02-29'), ['month', 'day']),
    '1 month and 0 days'
  );
  assert.equal(formatElapsed(new Date('2024-02-29'), new Date('2025-02-28'), ['year']), '1 year');
  assert.equal(formatElapsed(start, new Date('2024-04-02T09:29:59Z'), ['month']), '11 months');
  assert.equal(formatElapsed(start, new Date('2024-04-02T09:30:00Z'), ['month']), '12 months');
  assert.equal(formatElapsed(start, start, ['minute']), '0 minutes');
  assert.throws(() => elapsed(end, start, units), RangeError);

  const ask = (message, topic = '') =>
    experienceAnswer(normalizeQuestion(message), normalizeQuestion(topic), profile, instant);
  const first = 'how much exorience have biplab in it';
  assert.match(ask(first), /3 years and 8 months.*April 2023.*December 2026/);
  assert.match(ask('how many years ans moths ?', first), /3 years and 8 months/);
  assert.match(ask('in months', first), /44 months/);
  assert.match(ask('days?', first), /1,368 days/);
  assert.match(ask('convert into hours', first), /32,848 hours.*midnight IST/);
  assert.match(ask('in munites?', first), /1,970,904 minutes.*midnight IST/);
  assert.match(
    ask('years months days hours minutes', first),
    /3 years, 8 months, 28 days, 16 hours, and 24 minutes/
  );
  assert.match(ask('When did he join Simpsoft?'), /1 April 2023/);
  assert.match(ask('how long as a Staff Software Engineer?'), /promotion date/);
  assert.match(ask('how many days', 'how old is Biplab?'), /10,133 days/);
  assert.equal(ask('how many years of AI experience?'), null);
  assert.equal(ask('which year?', first), null);
}
