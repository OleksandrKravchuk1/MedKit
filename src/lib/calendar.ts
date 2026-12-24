import { getDaysInMonth } from "date-fns";

import { parseIsoDate, toIsoDate, toLastDayOfMonth } from "./dates";

/*
 * Pure helpers for the calendar dialog. Months are 0-based, as in `Date`;
 * days are 'YYYY-MM-DD'.
 */

/** 0 = Sunday, 1 = Monday. */
export type WeekStart = 0 | 1;

export type YearMonth = { year: number; month: number };

/** Six weeks, so the dialog keeps its height from month to month. */
const GRID_CELLS = 42;
const YEARS_BACK = 10;
const YEARS_AHEAD = 30;

export function buildMonthGrid(
  year: number,
  month: number,
  weekStartsOn: WeekStart,
): (string | null)[] {
  const first = new Date(year, month, 1);
  const padding = (first.getDay() - weekStartsOn + 7) % 7;
  const days = getDaysInMonth(first);

  return Array.from({ length: GRID_CELLS }, (_, index) => {
    const day = index - padding + 1;
    return day >= 1 && day <= days
      ? toIsoDate(new Date(year, month, day))
      : null;
  });
}

export function shiftMonth(
  { year, month }: YearMonth,
  delta: number,
): YearMonth {
  const shifted = new Date(year, month + delta, 1);
  return { year: shifted.getFullYear(), month: shifted.getMonth() };
}

export function toMonthEndIso(year: number, month: number): string {
  return toLastDayOfMonth(toIsoDate(new Date(year, month, 1)));
}

/** Same month and day in another year; 29 February becomes the 28th. */
export function moveToYear(iso: string, year: number): string {
  const date = parseIsoDate(iso);
  const month = date.getMonth();
  const day = Math.min(
    date.getDate(),
    getDaysInMonth(new Date(year, month, 1)),
  );
  return toIsoDate(new Date(year, month, day));
}

/** Years offered around today, widened to include the current value. */
export function yearRange(today: string, value: string): number[] {
  const currentYear = parseIsoDate(today).getFullYear();
  const valueYear = parseIsoDate(value).getFullYear();
  const first = Math.min(currentYear - YEARS_BACK, valueYear);
  const last = Math.max(currentYear + YEARS_AHEAD, valueYear);
  return Array.from({ length: last - first + 1 }, (_, index) => first + index);
}
