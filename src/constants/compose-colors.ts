import type { MaterialColors } from "@expo/ui/jetpack-compose";

import { palette, type ColorSchemeName, type Palette } from "./theme";

/** Compose reads our palette instead of colours derived from the wallpaper. */
function toMaterialColors(colors: Palette): Partial<MaterialColors> {
  return {
    primary: colors.primary,
    onPrimary: "#FFFFFF",
    background: colors.background,
    onBackground: colors.foreground,
    surface: colors.card,
    onSurface: colors.foreground,
    onSurfaceVariant: colors.muted,
    outline: colors.input,
    outlineVariant: colors.border,
    error: colors.danger,
  };
}

/** Material 3 colour roles; roles not listed come from the seed colour (primary). */
export const composeColors: Record<ColorSchemeName, Partial<MaterialColors>> = {
  light: toMaterialColors(palette.light),
  dark: toMaterialColors(palette.dark),
};
