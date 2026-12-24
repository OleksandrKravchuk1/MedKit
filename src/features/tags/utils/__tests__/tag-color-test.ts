import { DEFAULT_TAGS, TAG_COLOR_PALETTE } from "@/constants/tags";

import { normalizeTagColor, readableTextColor } from "../tag-color";

describe("normalizeTagColor", () => {
  it("returns an upper case #RRGGBB code", () => {
    expect(normalizeTagColor("#a1b2c3")).toBe("#A1B2C3");
  });

  it("ignores surrounding spaces", () => {
    expect(normalizeTagColor("  #A1B2C3 ")).toBe("#A1B2C3");
  });

  it("accepts a code without the hash", () => {
    expect(normalizeTagColor("a1b2c3")).toBe("#A1B2C3");
  });

  it("expands the three digit short form", () => {
    expect(normalizeTagColor("#f0a")).toBe("#FF00AA");
  });

  it.each(["", "#", "#12", "#1234", "#1234567", "##123456", "#GGGGGG", "red"])(
    "returns null when the text is not a colour: %s",
    (text) => {
      expect(normalizeTagColor(text)).toBeNull();
    },
  );
});

describe("readableTextColor", () => {
  const ownColors = [
    ...TAG_COLOR_PALETTE,
    ...DEFAULT_TAGS.map((tag) => tag.color),
  ].filter((color) => color !== "#EAB308");

  it.each(ownColors)("keeps white text on the app colour %s", (background) => {
    expect(readableTextColor(background)).toBe("#FFFFFF");
  });

  it.each(["#000000", "#1E3A8A", "#7F1D1D"])(
    "returns white on the dark background %s",
    (background) => {
      expect(readableTextColor(background)).toBe("#FFFFFF");
    },
  );

  it.each(["#EAB308", "#FFFFFF", "#FFFF00"])(
    "returns the dark colour when white contrasts too little with %s",
    (background) => {
      expect(readableTextColor(background)).toBe("#111827");
    },
  );

  it("returns white when the text is not a colour", () => {
    expect(readableTextColor("nope")).toBe("#FFFFFF");
  });
});
