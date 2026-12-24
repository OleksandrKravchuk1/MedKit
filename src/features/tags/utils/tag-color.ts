import { HEX_COLOR_PATTERN } from "@/constants/tags";

const LIGHT_TEXT = "#FFFFFF";
const DARK_TEXT = "#111827";
// Deliberately below WCAG AA: the app's own tag colours keep white text.
const MIN_WHITE_CONTRAST = 2.2;

/** Typed text as "#RRGGBB" ("#" optional, 3 digits allowed), else null. */
export function normalizeTagColor(text: string): string | null {
  const digits = text.trim().replace(/^#/, "");
  const full = digits.length === 3 ? digits.replace(/./g, "$&$&") : digits;
  const color = `#${full.toUpperCase()}`;
  return HEX_COLOR_PATTERN.test(color) ? color : null;
}

/** WCAG relative luminance of a "#RRGGBB" colour. */
function luminance(color: string): number {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(color.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast of white text on a "#RRGGBB" background. */
function whiteContrast(background: string): number {
  return 1.05 / (luminance(background) + 0.05);
}

/** White text, or dark where white would be barely visible. */
export function readableTextColor(background: string): string {
  const color = normalizeTagColor(background);
  if (!color) return LIGHT_TEXT;
  return whiteContrast(color) < MIN_WHITE_CONTRAST ? DARK_TEXT : LIGHT_TEXT;
}
