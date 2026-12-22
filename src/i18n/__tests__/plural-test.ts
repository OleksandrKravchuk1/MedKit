import { pluralCategory } from "../plural";

describe("pluralCategory", () => {
  describe("uk", () => {
    it.each([1, 21, 101, 1001, -1])("%i → one", (n) => {
      expect(pluralCategory("uk", n)).toBe("one");
    });

    it.each([2, 3, 4, 22, 104, -2])("%i → few", (n) => {
      expect(pluralCategory("uk", n)).toBe("few");
    });

    it.each([0, 5, 10, 11, 12, 13, 14, 19, 25, 111, 112])("%i → many", (n) => {
      expect(pluralCategory("uk", n)).toBe("many");
    });
  });

  describe("en", () => {
    it.each([1, -1])("%i → one", (n) => {
      expect(pluralCategory("en", n)).toBe("one");
    });

    it.each([0, 2, 11, 21])("%i → other", (n) => {
      expect(pluralCategory("en", n)).toBe("other");
    });
  });
});
