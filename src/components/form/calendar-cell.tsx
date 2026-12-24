import { Pressable, Text, View } from "react-native";

import { cn } from "@/lib/cn";

type CalendarCellProps = {
  label: string;
  accessibilityLabel: string;
  selected: boolean;
  /** Today or the current month: outlined when not selected. */
  current?: boolean;
  onPress: () => void;
  /** Size of the highlighted shape. */
  shapeClassName: string;
};

/** Selectable day, month or year of the calendar dialog. */
export function CalendarCell({
  label,
  accessibilityLabel,
  selected,
  current = false,
  onPress,
  shapeClassName,
}: CalendarCellProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected }}
      onPress={onPress}
      className="flex-1 items-center justify-center"
    >
      <View
        className={cn(
          "items-center justify-center rounded-full border",
          shapeClassName,
          current ? "border-primary" : "border-transparent",
          selected && "border-primary bg-primary",
        )}
      >
        <Text
          maxFontSizeMultiplier={1.8}
          className={cn(
            "text-[14px]",
            selected ? "font-semibold text-white" : "text-foreground",
          )}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
}
