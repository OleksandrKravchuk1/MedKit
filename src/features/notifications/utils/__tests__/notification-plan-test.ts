import type { ReminderPackage } from "../../types/notification-types";
import { buildNotificationPlan } from "../notification-plan";

/** Local date and time: tests don't depend on the machine's time zone. */
function at(year: number, month: number, day: number, hours = 0, minutes = 0) {
  return new Date(year, month - 1, day, hours, minutes);
}

/** A package added long ago, so its reminder is the regular one. */
function pkg(id: number, expiryDate: string, medicineId = 1): ReminderPackage {
  return { id, medicineId, expiryDate, createdAt: at(2027, 1, 1) };
}

const medicineNames = new Map([
  [1, "Nurofen"],
  [2, "Aspirin"],
]);

function plan(
  packages: ReminderPackage[],
  options: { now?: Date; limit?: number } = {},
) {
  return buildNotificationPlan({
    packages,
    medicineNames,
    remindDaysBefore: 7,
    notifyTime: "10:00",
    now: options.now ?? at(2027, 2, 1),
    limit: options.limit ?? 60,
  });
}

describe("buildNotificationPlan", () => {
  it("builds an item with the medicine name and reminder date", () => {
    const result = plan([pkg(10, "2027-03-20", 2)]);

    expect(result).toEqual([
      {
        packageId: 10,
        medicineId: 2,
        medicineName: "Aspirin",
        expiryDate: "2027-03-20",
        date: at(2027, 3, 13, 10, 0),
      },
    ]);
  });

  it("sorts reminders soonest first", () => {
    const result = plan([
      pkg(1, "2027-05-01"),
      pkg(2, "2027-03-01"),
      pkg(3, "2027-04-01"),
    ]);

    expect(result.map((item) => item.packageId)).toEqual([2, 3, 1]);
  });

  it("keeps only the nearest `limit` reminders", () => {
    const result = plan(
      [pkg(1, "2027-05-01"), pkg(2, "2027-03-01"), pkg(3, "2027-04-01")],
      { limit: 2 },
    );

    expect(result.map((item) => item.packageId)).toEqual([2, 3]);
  });

  it("drops reminders that are already past or exactly now", () => {
    const result = plan(
      [pkg(1, "2027-03-10"), pkg(2, "2027-03-20"), pkg(3, "2027-03-21")],
      { now: at(2027, 3, 13, 10, 0) },
    );

    expect(result.map((item) => item.packageId)).toEqual([3]);
  });

  it("skips packages whose medicine is unknown", () => {
    const result = plan([pkg(1, "2027-03-20", 99)]);

    expect(result).toEqual([]);
  });

  it("skips packages without a reminder (added on the expiry day)", () => {
    const addedOnExpiryDay: ReminderPackage = {
      ...pkg(1, "2027-03-20"),
      createdAt: at(2027, 3, 20, 8, 0),
    };

    const result = plan([addedOnExpiryDay], { now: at(2027, 3, 20, 9, 0) });

    expect(result).toEqual([]);
  });
});
