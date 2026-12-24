import {
  monthName,
  monthShortName,
  monthYearLabel,
  weekdayLabels,
  weekStartsOn,
} from "../calendar-labels";

describe("monthName", () => {
  it.each([
    ["uk", "грудень"],
    ["en", "December"],
  ] as const)("returns the standalone name in %s", (language, expected) => {
    expect(monthName(11, language)).toBe(expected);
  });
});

describe("monthShortName", () => {
  it.each([
    ["uk", "Груд."],
    ["en", "Dec"],
  ] as const)(
    "returns a capitalised short name in %s",
    (language, expected) => {
      expect(monthShortName(11, language)).toBe(expected);
    },
  );
});

describe("monthYearLabel", () => {
  it.each([
    ["uk", "Грудень 2026"],
    ["en", "December 2026"],
  ] as const)(
    "uses the nominative month with a capital letter in %s",
    (language, expected) => {
      expect(monthYearLabel(2026, 11, language)).toBe(expected);
    },
  );
});

describe("weekStartsOn", () => {
  it("starts the week on Monday in Ukrainian", () => {
    expect(weekStartsOn("uk")).toBe(1);
  });

  it("starts the week on Sunday in English", () => {
    expect(weekStartsOn("en")).toBe(0);
  });
});

describe("weekdayLabels", () => {
  it.each([
    ["uk", ["пн", "вт", "ср", "чт", "пт", "сб", "нд"]],
    ["en", ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"]],
  ] as const)("lists headers in week order in %s", (language, expected) => {
    expect(weekdayLabels(language)).toEqual(expected);
  });
});
