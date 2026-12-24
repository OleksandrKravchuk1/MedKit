import { getPackageSwipeTargets } from "../package-swipe";

describe("getPackageSwipeTargets", () => {
  it("marks an active package used on a swipe to the right", () => {
    expect(getPackageSwipeTargets("active").right).toBe("used");
  });

  it("marks an active package discarded on a swipe to the left", () => {
    expect(getPackageSwipeTargets("active").left).toBe("discarded");
  });

  it.each(["used", "discarded"] as const)(
    "restores a %s package on a swipe to the left",
    (status) => {
      expect(getPackageSwipeTargets(status).left).toBe("active");
    },
  );

  it.each(["used", "discarded"] as const)(
    "does nothing with a %s package on a swipe to the right",
    (status) => {
      expect(getPackageSwipeTargets(status).right).toBeNull();
    },
  );

  it.each(["active", "used", "discarded"] as const)(
    "never targets the status a %s package already has",
    (status) => {
      const { right, left } = getPackageSwipeTargets(status);

      expect([right, left]).not.toContain(status);
    },
  );
});
