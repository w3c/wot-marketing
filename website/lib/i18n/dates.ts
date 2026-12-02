import type { Locale } from './config';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function formatRange(format: Intl.DateTimeFormat, start: Date, end: Date, lang: Locale) {
  // Intl falls back to numeric dates (2027/1/14 – 2027/1/15) for Chinese ranges
  return lang === 'zh' ? `${format.format(start)}至${format.format(end)}` : format.formatRange(start, end);
}

/**
 * Localizes the English date texts used in the lib/ data files, e.g. "9 April 2020", "14-15 January 2027",
 * "21 June - 2 July 2021", "October 2020" or "March/April 2023". Texts in any other format are returned unchanged.
 */
export function localizeDate(text: string, lang: Locale): string {
  if (lang === 'en') return text;

  const days = text.match(/^(\d+)(?: ([A-Z][a-z]+))?(?:\s*-\s*(\d+))? ([A-Z][a-z]+) (\d{4})$/);
  if (days) {
    const [, startDay, startMonthName, endDay, endMonthName, year] = days;
    const endMonth = MONTHS.indexOf(endMonthName);
    const startMonth = startMonthName ? MONTHS.indexOf(startMonthName) : endMonth;
    if (startMonth < 0 || endMonth < 0) return text;

    const format = new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
    const start = new Date(Date.UTC(Number(year), startMonth, Number(startDay)));
    return endDay
      ? formatRange(format, start, new Date(Date.UTC(Number(year), endMonth, Number(endDay))), lang)
      : format.format(start);
  }

  const months = text.match(/^([A-Z][a-z]+)(?:\/([A-Z][a-z]+))? (\d{4})$/);
  if (months) {
    const [, startMonthName, endMonthName, year] = months;
    const startMonth = MONTHS.indexOf(startMonthName);
    const endMonth = endMonthName ? MONTHS.indexOf(endMonthName) : startMonth;
    if (startMonth < 0 || endMonth < 0) return text;

    const format = new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric', timeZone: 'UTC' });
    const start = new Date(Date.UTC(Number(year), startMonth));
    return endMonthName
      ? formatRange(format, start, new Date(Date.UTC(Number(year), endMonth)), lang)
      : format.format(start);
  }

  return text;
}
