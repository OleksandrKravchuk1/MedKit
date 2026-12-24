import { SymbolView } from "expo-symbols";
import { Pressable, Text, View } from "react-native";

import { useThemeColors } from "@/hooks/use-theme-colors";
import { cn } from "@/lib/cn";

type ChipProps = {
  label: string;
  selected: boolean;
  onPress: () => void;
  /** Optional color dot (e.g. tag color); becomes the checkmark when selected. */
  color?: string;
  disabled?: boolean;
};

/** Material 3 filter chip: 32dp high, 48dp touch target. */
export function Chip({ label, selected, onPress, color, disabled }: ChipProps) {
  const { colors } = useThemeColors();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected, disabled }}
      onPress={onPress}
      disabled={disabled}
      hitSlop={8}
      className={cn(
        "min-h-[32px] flex-row items-center rounded-lg border px-3 py-1 active:opacity-70",
        selected ? "border-primary-soft bg-primary-soft" : "border-input",
        disabled && "opacity-50",
      )}
    >
      {selected ? (
        <View className="mr-1.5">
          <SymbolView
            name={{ ios: "checkmark", android: "check", web: "check" }}
            tintColor={color ?? colors.primary}
            size={16}
          />
        </View>
      ) : color ? (
        <View
          className="mr-1.5 h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: color }}
        />
      ) : null}
      <Text
        className={cn(
          "text-sm",
          selected ? "font-semibold text-primary" : "text-foreground",
        )}
      >
        {label}
      </Text>
    </Pressable>
  );
}
