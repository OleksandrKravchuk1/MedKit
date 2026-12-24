import { canStep, stepValue } from "../stepper";

describe("stepValue", () => {
  it("moves the value by one in the given direction", () => {
    expect(stepValue(5, 1, 1, 999)).toBe(6);
    expect(stepValue(5, -1, 1, 999)).toBe(4);
  });

  it("never goes below min", () => {
    expect(stepValue(1, -1, 1, 999)).toBe(1);
  });

  it("never goes above max", () => {
    expect(stepValue(999, 1, 1, 999)).toBe(999);
  });

  it.each([-1, 1] as const)(
    "starts from min when the field is empty (delta %i)",
    (delta) => {
      expect(stepValue(0, delta, 1, 999)).toBe(1);
    },
  );
});

describe("canStep", () => {
  it("returns false for decrement at min", () => {
    expect(canStep(1, -1, 1, 999)).toBe(false);
  });

  it("returns false for increment at max", () => {
    expect(canStep(999, 1, 1, 999)).toBe(false);
  });

  it.each([-1, 1] as const)(
    "returns true when the field is empty (delta %i)",
    (delta) => {
      expect(canStep(0, delta, 1, 999)).toBe(true);
    },
  );
});
