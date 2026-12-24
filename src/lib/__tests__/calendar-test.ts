import {
  buildMonthGrid,
  moveToYear,
  shiftMonth,
  toMonthEndIso,
  yearRange,
} from "../calendar";

// Months are 0-based, as in `Date`.
const FEBRUARY = 1;
const NOVEMBER = 10;
const DECEMBER = 11;

describe("buildMonthGrid", () => {
  it("returns six full weeks for any month", () => {
    expect(buildMonthGrid(2027, FEBRUARY, 1)).toHaveLength(42);
    expect(buildMonthGrid(2026, NOVEMBER, 0)).toHaveLength(42);
  });

  it("pads before the 1st for a week starting on Monday", () => {
    // 1 December 2026 is a Tuesday.
    const grid = buildMonthGrid(2026, DECEMBER, 1);

    expect(grid.slice(0, 2)).toEqual([null, "2026-12-01"]);
  });

  it("pads before the 1st for a week starting on Sunday", () => {
    const grid = buildMonthGrid(2026, DECEMBER, 0);

    expect(grid.slice(0, 3)).toEqual([null, null, "2026-12-01"]);
  });

  it("does not pad when the 1st falls on the first day of the week", () => {
    // 1 November 2026 is a Sunday.
    expect(buildMonthGrid(2026, NOVEMBER, 0)[0]).toBe("2026-11-01");
  });

  it("lists every day of the month and pads the rest with nulls", () => {
    const grid = buildMonthGrid(2026, DECEMBER, 1);
    const days = grid.filter((day) => day !== null);

    expect(days).toHaveLength(31);
    expect(days.at(-1)).toBe("2026-12-31");
    expect(grid.at(-1)).toBeNull();
  });

  it("includes 29 February in a leap year", () => {
    expect(buildMonthGrid(2028, FEBRUARY, 1)).toContain("2028-02-29");
  });
});

describe("shiftMonth", () => {
  it.each([
    [{ year: 2026, month: DECEMBER }, 1, { year: 2027, month: 0 }],
    [{ year: 2027, month: 0 }, -1, { year: 2026, month: DECEMBER }],
    [{ year: 2026, month: 5 }, 1, { year: 2026, month: 6 }],
  ])("shifts %o by %i across year boundaries", (from, delta, expected) => {
    expect(shiftMonth(from, delta)).toEqual(expected);
  });
});

describe("toMonthEndIso", () => {
  it.each([
    [2026, DECEMBER, "2026-12-31"],
    [2027, 3, "2027-04-30"],
    [2027, FEBRUARY, "2027-02-28"],
    [2028, FEBRUARY, "2028-02-29"],
  ])("returns the last day of %i month %i", (year, month, expected) => {
    expect(toMonthEndIso(year, month)).toBe(expected);
  });
});

describe("moveToYear", () => {
  it("keeps the month and day", () => {
    expect(moveToYear("2026-03-15", 2030)).toBe("2030-03-15");
  });

  it("clamps 29 February to the 28th in a common year", () => {
    expect(moveToYear("2028-02-29", 2029)).toBe("2029-02-28");
  });
});

describe("yearRange", () => {
  it("goes from ten years back to thirty years ahead", () => {
    const years = yearRange("2026-12-24", "2027-01-01");

    expect(years[0]).toBe(2016);
    expect(years.at(-1)).toBe(2056);
    expect(years).toHaveLength(41);
  });

  it.each([
    ["2001-05-01", 2001, 2056],
    ["2070-05-01", 2016, 2070],
  ])("widens to include the value %s", (value, first, last) => {
    const years = yearRange("2026-12-24", value);

    expect([years[0], years.at(-1)]).toEqual([first, last]);
  });
});
