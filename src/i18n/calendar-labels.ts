import { format } from "date-fns";
import { enUS, uk } from "date-fns/locale";

import type { WeekStart } from "@/lib/calendar";

import type { AppLanguage } from "./index";

/*
 * Calendar names in the app language. `LLLL` is the standalone (nominative)
 * month, unlike `MMMM` used next to a day number.
 */

const DATE_LOCALES = { uk, en: enUS } as const;
const WEEK_STARTS: Record<AppLanguage, WeekStart> = { uk: 1, en: 0 };

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/** 'грудень' / 'December' */
export function monthName(month: number, language: AppLanguage): string {
  return format(new Date(2000, month, 1), "LLLL", {
    locale: DATE_LOCALES[language],
  });
}

/** 'Груд.' / 'Dec' */
export function monthShortName(month: number, language: AppLanguage): string {
  return capitalize(
    format(new Date(2000, month, 1), "LLL", {
      locale: DATE_LOCALES[language],
    }),
  );
}

/** 'Грудень 2026' / 'December 2026' */
export function monthYearLabel(
  year: number,
  month: number,
  language: AppLanguage,
): string {
  return `${capitalize(monthName(month, language))} ${year}`;
}

export function weekStartsOn(language: AppLanguage): WeekStart {
  return WEEK_STARTS[language];
}

/** Two-letter weekday headers, first day of the week first. */
export function weekdayLabels(language: AppLanguage): string[] {
  const start = weekStartsOn(language);
  // 2 January 2000 is a Sunday.
  return Array.from({ length: 7 }, (_, index) =>
    format(new Date(2000, 0, 2 + start + index), "EEEEEE", {
      locale: DATE_LOCALES[language],
    }),
  );
}
