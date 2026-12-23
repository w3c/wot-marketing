// Formats a partial ISO date (YYYY, YYYY-MM or YYYY-MM-DD)
export function formatPartialDate(date: string, locale = 'en-GB'): string {
  const [year, month, day] = date.split('-').map(Number);
  return new Date(Date.UTC(year, (month ?? 1) - 1, day ?? 1)).toLocaleDateString(locale, {
    year: 'numeric',
    month: month ? 'long' : undefined,
    day: day ? 'numeric' : undefined,
    timeZone: 'UTC',
  });
}
