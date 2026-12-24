import type { ReactNode } from "react";
import { Pressable } from "react-native";

import { useThemeColors } from "@/hooks/use-theme-colors";
import { cn } from "@/lib/cn";

type SettingsIconButtonProps = {
  accessibilityLabel: string;
  onPress: () => void;
  disabled?: boolean;
  /** Draws a filled circle behind the icon. */
  tonal?: boolean;
  children: ReactNode;
};

/** Android: round Material icon button with a 48dp touch target. */
export function SettingsIconButton({
  accessibilityLabel,
  onPress,
  disabled = false,
  tonal = false,
  children,
}: SettingsIconButtonProps) {
  const { colors } = useThemeColors();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      android_ripple={{ color: colors.input, borderless: true, radius: 24 }}
      className={cn(
        "h-[48px] w-[48px] items-center justify-center rounded-full",
        tonal && "bg-subtle",
        disabled && "opacity-40",
      )}
    >
      {children}
    </Pressable>
  );
}
