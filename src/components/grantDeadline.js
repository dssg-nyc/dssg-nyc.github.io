// The deadline shown on the home page: 12:00 PM ET on the last day of the current month, in New York.
export function grantDeadline(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: 'numeric' }).formatToParts(now);
  const part = (type) => Number(parts.find((p) => p.type === type).value);
  const lastDay = new Date(Date.UTC(part('year'), part('month'), 0, 12));
  const date = new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric' }).format(lastDay);
  return { iso: lastDay.toISOString().slice(0, 10), label: `${date}, 12:00 PM ET` };
}
