import { SymbolView } from "expo-symbols";
import { Pressable, Text, View } from "react-native";

import type { Tag } from "@/db/schema";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { cn } from "@/lib/cn";

export type TagSelectRowProps = {
  tag: Pick<Tag, "name" | "color">;
  selected: boolean;
  onPress: () => void;
  disabled?: boolean;
  /** Android: draws the separator above the row (all rows except the first). */
  separator?: boolean;
};

/** Material 3 list row: colour dot, tag name and a checkbox. */
export function TagSelectRow({
  tag,
  selected,
  onPress,
  disabled = false,
  separator = false,
}: TagSelectRowProps) {
  const { colors } = useThemeColors();

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityState={{ checked: selected, disabled }}
      accessibilityLabel={tag.name}
      onPress={onPress}
      disabled={disabled}
      android_ripple={{ color: colors.border }}
      className={cn(
        "min-h-[56px] flex-row items-center gap-4 px-4 py-3",
        separator && "border-t border-border",
        disabled && "opacity-50",
      )}
    >
      <View
        className="h-4 w-4 rounded-full"
        style={{ backgroundColor: tag.color }}
      />
      <Text className="flex-1 text-base text-foreground">{tag.name}</Text>
      <SymbolView
        name={
          selected
            ? {
                ios: "checkmark.square.fill",
                android: "check_box",
                web: "check_box",
              }
            : {
                ios: "square",
                android: "check_box_outline_blank",
                web: "check_box_outline_blank",
              }
        }
        tintColor={selected ? colors.primary : colors.muted}
        size={24}
      />
    </Pressable>
  );
}
