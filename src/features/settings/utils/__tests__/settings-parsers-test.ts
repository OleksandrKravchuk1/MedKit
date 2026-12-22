import {
  parseLanguage,
  parseNotifyTime,
  parseRemindDays,
} from "../settings-parsers";

describe("parseRemindDays", () => {
  it.each([
    ["1", 1],
    ["7", 7],
    ["60", 60],
  ])("%s → %i", (value, expected) => {
    expect(parseRemindDays(value)).toBe(expected);
  });

  it.each(["0", "61", "-3", "7.5", "abc", ""])(
    "falls back to 7 for %p",
    (value) => {
      expect(parseRemindDays(value)).toBe(7);
    },
  );

  it("falls back to 7 when the setting is missing", () => {
    expect(parseRemindDays(undefined)).toBe(7);
  });
});

describe("parseNotifyTime", () => {
  it.each(["00:00", "09:05", "10:00", "23:59"])("keeps %s", (value) => {
    expect(parseNotifyTime(value)).toBe(value);
  });

  it.each(["24:00", "25:00", "10:60", "9:05", "9:5", "abc", ""])(
    "falls back to 10:00 for %p",
    (value) => {
      expect(parseNotifyTime(value)).toBe("10:00");
    },
  );

  it("falls back to 10:00 when the setting is missing", () => {
    expect(parseNotifyTime(undefined)).toBe("10:00");
  });
});

describe("parseLanguage", () => {
  it.each(["system", "uk", "en"])("keeps %s", (value) => {
    expect(parseLanguage(value)).toBe(value);
  });

  it.each(["de", "UK", "", undefined])(
    "falls back to system for %p",
    (value) => {
      expect(parseLanguage(value)).toBe("system");
    },
  );
});
