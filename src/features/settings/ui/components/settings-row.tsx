import type { ReactNode } from "react";
import { Pressable, Text, View } from "react-native";

import { useThemeColors } from "@/hooks/use-theme-colors";

type SettingsRowProps = {
  label: string;
  value?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  onPress?: () => void;
};

/** Android: one row of a settings section. Pressable when onPress is set. */
export function SettingsRow({
  label,
  value,
  leading,
  trailing,
  onPress,
}: SettingsRowProps) {
  const { colors } = useThemeColors();

  return (
    <Pressable
      accessibilityRole={onPress ? "button" : undefined}
      disabled={!onPress}
      onPress={onPress}
      android_ripple={onPress ? { color: colors.border } : undefined}
      className="min-h-[56px] flex-row items-center gap-4 px-4 py-2"
    >
      {leading}
      <View className="flex-1">
        <Text className="text-base text-foreground">{label}</Text>
        {value ? <Text className="text-sm text-muted">{value}</Text> : null}
      </View>
      {trailing}
    </Pressable>
  );
}
