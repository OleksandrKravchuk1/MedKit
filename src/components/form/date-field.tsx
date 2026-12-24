import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, Text, View } from "react-native";

import { useThemeColors } from "@/hooks/use-theme-colors";
import { formatDate, formatMonthYear } from "@/i18n/format";
import { cn } from "@/lib/cn";
import { parseIsoDate, toIsoDate } from "@/lib/dates";

import { DatePicker } from "./date-picker";
import { OutlinedFieldFrame } from "./field";

type DateFieldProps = {
  label: string;
  /** 'YYYY-MM-DD' or null when not chosen yet. */
  value: string | null;
  onChange: (iso: string) => void;
  /** i18n key of the validation message. */
  error?: string;
  /** Show and choose only month and year. */
  monthOnly?: boolean;
};

/** Form field that opens the platform date picker. */
export function DateField({
  label,
  value,
  onChange,
  error,
  monthOnly = false,
}: DateFieldProps) {
  const { t } = useTranslation();
  const { colors } = useThemeColors();
  const [open, setOpen] = useState(false);

  const text = value
    ? monthOnly
      ? formatMonthYear(value)
      : formatDate(value)
    : t("datePicker.placeholder");

  return (
    <View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityValue={{ text }}
        onPress={() => setOpen((o) => !o)}
      >
        <OutlinedFieldFrame label={label} error={error} focused={open}>
          <View className="flex-row items-center gap-3">
            <Text
              className={cn(
                "flex-1 py-[8px] text-[16px]",
                value ? "text-foreground" : "text-muted",
              )}
            >
              {text}
            </Text>
            <SymbolView
              name={{ ios: "calendar", android: "calendar_today" }}
              tintColor={colors.muted}
              size={20}
            />
          </View>
        </OutlinedFieldFrame>
      </Pressable>
      {open ? (
        <DatePicker
          value={value ? parseIsoDate(value) : new Date()}
          monthOnly={monthOnly}
          onChange={(date) => onChange(toIsoDate(date))}
          onClose={() => setOpen(false)}
        />
      ) : null}
    </View>
  );
}
