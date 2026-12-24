import { Text, View } from "react-native";

import { weekdayLabels, weekStartsOn } from "@/i18n/calendar-labels";
import { formatDate } from "@/i18n/format";
import { getCurrentLanguage } from "@/i18n";
import { buildMonthGrid, type YearMonth } from "@/lib/calendar";
import { parseIsoDate } from "@/lib/dates";

import { CalendarCell } from "./calendar-cell";

type CalendarDayGridProps = {
  view: YearMonth;
  selected: string;
  today: string;
  onSelect: (iso: string) => void;
};

/** Weekday headers and the days of the shown month. */
export function CalendarDayGrid({
  view,
  selected,
  today,
  onSelect,
}: CalendarDayGridProps) {
  const language = getCurrentLanguage();
  const days = buildMonthGrid(view.year, view.month, weekStartsOn(language));
  const weeks = Array.from({ length: days.length / 7 }, (_, week) =>
    days.slice(week * 7, week * 7 + 7),
  );

  return (
    <View>
      <View className="flex-row">
        {weekdayLabels(language).map((weekday) => (
          <Text
            key={weekday}
            maxFontSizeMultiplier={1.8}
            className="flex-1 py-1 text-center text-xs text-muted"
          >
            {weekday}
          </Text>
        ))}
      </View>
      {weeks.map((week, weekIndex) => (
        <View key={weekIndex} className="min-h-[40px] flex-row">
          {week.map((iso, dayIndex) =>
            iso ? (
              <CalendarCell
                key={iso}
                label={String(parseIsoDate(iso).getDate())}
                accessibilityLabel={formatDate(iso)}
                selected={iso === selected}
                current={iso === today}
                onPress={() => onSelect(iso)}
                shapeClassName="h-[40px] w-[40px]"
              />
            ) : (
              <View key={dayIndex} className="flex-1" />
            ),
          )}
        </View>
      ))}
    </View>
  );
}
