import { getExpiryStatus, getReminderDate, toLastDayOfMonth } from "../dates";

/** Local date and time: tests don't depend on the machine's time zone. */
function at(year: number, month: number, day: number, hours = 0, minutes = 0) {
  return new Date(year, month - 1, day, hours, minutes);
}

describe("getReminderDate", () => {
  it("reminds remindDaysBefore days before expiry at notifyTime", () => {
    const reminder = getReminderDate("2027-03-20", at(2027, 1, 1), 7, "10:00");

    expect(reminder).toEqual(at(2027, 3, 13, 10, 0));
  });

  it("moves the reminder to the day after adding when the regular one is earlier", () => {
    const reminder = getReminderDate(
      "2027-03-20",
      at(2027, 3, 18, 15, 30),
      7,
      "10:00",
    );

    expect(reminder).toEqual(at(2027, 3, 19, 10, 0));
  });

  it("reminds on the expiry day itself", () => {
    const reminder = getReminderDate("2027-03-20", at(2027, 3, 19), 7, "10:00");

    expect(reminder).toEqual(at(2027, 3, 20, 10, 0));
  });

  it("returns null when the reminder would come after expiry", () => {
    const reminder = getReminderDate("2027-03-20", at(2027, 3, 20), 7, "10:00");

    expect(reminder).toBeNull();
  });

  it("uses the given remindDaysBefore and notifyTime", () => {
    const reminder = getReminderDate("2027-03-20", at(2027, 1, 1), 30, "09:05");

    expect(reminder).toEqual(at(2027, 2, 18, 9, 5));
  });

  it("gives the same moment when recomputed later from the same data", () => {
    const addedAt = at(2027, 3, 18, 15, 30);

    const first = getReminderDate("2027-03-20", addedAt, 7, "10:00");
    const second = getReminderDate("2027-03-20", addedAt, 7, "10:00");

    expect(second).toEqual(first);
  });
});

describe("getExpiryStatus", () => {
  it.each([
    ["2027-03-19", "expired"], // yesterday
    ["2027-03-20", "soon"], // expires today: still usable
    ["2027-04-19", "soon"], // 30 days left
    ["2027-04-20", "ok"], // 31 days left
  ] as const)("expiry %s, today 2027-03-20 → %s", (expiry, expected) => {
    expect(getExpiryStatus(expiry, "2027-03-20")).toBe(expected);
  });
});

describe("toLastDayOfMonth", () => {
  it.each([
    ["2027-02-01", "2027-02-28"],
    ["2028-02-01", "2028-02-29"], // leap year
    ["2027-12-15", "2027-12-31"],
    ["2027-04-30", "2027-04-30"],
  ])("%s → %s", (input, expected) => {
    expect(toLastDayOfMonth(input)).toBe(expected);
  });
});
