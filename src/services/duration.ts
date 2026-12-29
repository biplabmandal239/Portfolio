const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const IST = 5.5 * HOUR;

export const units = ['year', 'month', 'day', 'hour', 'minute'] as const;
export type Unit = (typeof units)[number];

// Use UTC calendar operations on Indian wall time so the visitor's timezone
// and daylight-saving changes do not affect the result.
export const indiaTime = (instant: Date) => new Date(instant.getTime() + IST);

// An anniversary on the 29th–31st falls on the last day of a shorter month.
function addMonths(start: Date, months: number) {
  const date = new Date(start);
  date.setUTCMonth(start.getUTCMonth() + months + 1, 0);
  date.setUTCDate(Math.min(start.getUTCDate(), date.getUTCDate()));
  return date;
}

// A single unit gives a total. Multiple units split the same interval into
// completed calendar units followed by the remaining days, hours and minutes.
export function elapsed(start: Date, end: Date, requested: readonly Unit[]) {
  if (!(start <= end)) throw new RangeError('Invalid date range');
  let months =
    (end.getUTCFullYear() - start.getUTCFullYear()) * 12 + end.getUTCMonth() - start.getUTCMonth();
  if (addMonths(start, months) > end) months--;
  const years = requested.includes('year') ? Math.floor(months / 12) : 0;
  const values = { year: years, month: 0, day: 0, hour: 0, minute: 0 };
  if (requested.includes('month')) values.month = months - 12 * years;
  let remaining = end.getTime() - addMonths(start, 12 * years + values.month).getTime();
  for (const [unit, size] of [
    ['day', DAY],
    ['hour', HOUR],
    ['minute', MINUTE]
  ] as const) {
    if (!requested.includes(unit)) continue;
    values[unit] = Math.floor(remaining / size);
    remaining %= size;
  }
  return values;
}

export function formatElapsed(start: Date, end: Date, requested: readonly Unit[]) {
  const values = elapsed(start, end, requested);
  const parts = units
    .filter((unit) => requested.includes(unit))
    .map((unit) => {
      const n = values[unit];
      return n.toLocaleString('en-US') + ' ' + unit + (n === 1 ? '' : 's');
    });
  return new Intl.ListFormat('en', { type: 'conjunction' }).format(parts);
}
