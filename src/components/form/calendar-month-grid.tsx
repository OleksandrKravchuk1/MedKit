import { View } from "react-native";

import { monthShortName, monthYearLabel } from "@/i18n/calendar-labels";
import { getCurrentLanguage } from "@/i18n";
import { parseIsoDate } from "@/lib/dates";

import { CalendarCell } from "./calendar-cell";

const ROWS = [0, 1, 2, 3];
const COLUMNS = [0, 1, 2];

type CalendarMonthGridProps = {
  year: number;
  selected: string;
  today: string;
  /** 0-based month. */
  onSelect: (month: number) => void;
};

/** 3×4 months of one year. */
export function CalendarMonthGrid({
  year,
  selected,
  today,
  onSelect,
}: CalendarMonthGridProps) {
  const language = getCurrentLanguage();
  const selectedDate = parseIsoDate(selected);
  const todayDate = parseIsoDate(today);

  return (
    <View className="py-1">
      {ROWS.map((row) => (
        <View key={row} className="min-h-[56px] flex-row">
          {COLUMNS.map((column) => {
            const month = row * COLUMNS.length + column;
            return (
              <CalendarCell
                key={month}
                label={monthShortName(month, language)}
                accessibilityLabel={monthYearLabel(year, month, language)}
                selected={
                  year === selectedDate.getFullYear() &&
                  month === selectedDate.getMonth()
                }
                current={
                  year === todayDate.getFullYear() &&
                  month === todayDate.getMonth()
                }
                onPress={() => onSelect(month)}
                shapeClassName="min-h-[40px] w-[80px] py-2"
              />
            );
          })}
        </View>
      ))}
    </View>
  );
}
