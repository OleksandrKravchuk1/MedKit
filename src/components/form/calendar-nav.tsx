import { SymbolView, type AndroidSymbol } from "expo-symbols";
import { useTranslation } from "react-i18next";
import { Pressable, Text, View } from "react-native";

import { useThemeColors } from "@/hooks/use-theme-colors";
import { cn } from "@/lib/cn";

type ArrowProps = {
  icon: AndroidSymbol;
  accessibilityLabel: string;
  disabled: boolean;
  onPress: () => void;
};

function Arrow({ icon, accessibilityLabel, disabled, onPress }: ArrowProps) {
  const { colors } = useThemeColors();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      className={cn(
        "h-[48px] w-[48px] items-center justify-center rounded-full active:bg-subtle",
        disabled && "opacity-40",
      )}
    >
      <SymbolView
        name={{ android: icon }}
        tintColor={colors.foreground}
        size={24}
      />
    </Pressable>
  );
}

type CalendarNavProps = {
  title: string;
  choosingYear: boolean;
  onToggleYears: () => void;
  previousLabel: string;
  nextLabel: string;
  previousDisabled: boolean;
  nextDisabled: boolean;
  onPrevious: () => void;
  onNext: () => void;
};

/** Title that opens the year list, with arrows to step back and forward. */
export function CalendarNav({
  title,
  choosingYear,
  onToggleYears,
  previousLabel,
  nextLabel,
  previousDisabled,
  nextDisabled,
  onPrevious,
  onNext,
}: CalendarNavProps) {
  const { t } = useTranslation();
  const { colors } = useThemeColors();

  return (
    <View className="flex-row items-center">
      <View className="flex-1 flex-row">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${title}, ${t("datePicker.chooseYear")}`}
          accessibilityState={{ expanded: choosingYear }}
          onPress={onToggleYears}
          className="min-h-[48px] shrink flex-row items-center rounded-full px-2 active:bg-subtle"
        >
          <Text className="shrink text-sm font-semibold text-foreground">
            {title}
          </Text>
          <SymbolView
            name={{
              android: choosingYear ? "arrow_drop_up" : "arrow_drop_down",
            }}
            tintColor={colors.foreground}
            size={24}
          />
        </Pressable>
      </View>
      {choosingYear ? null : (
        <>
          <Arrow
            icon="chevron_left"
            accessibilityLabel={previousLabel}
            disabled={previousDisabled}
            onPress={onPrevious}
          />
          <Arrow
            icon="chevron_right"
            accessibilityLabel={nextLabel}
            disabled={nextDisabled}
            onPress={onNext}
          />
        </>
      )}
    </View>
  );
}
