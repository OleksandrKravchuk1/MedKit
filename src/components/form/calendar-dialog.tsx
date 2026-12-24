import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";

import { Button } from "@/components/ui/button";
import { useToday } from "@/hooks/use-today";
import { formatDate, formatMonthYear } from "@/i18n/format";
import {
  moveToYear,
  shiftMonth,
  toMonthEndIso,
  yearRange,
  type YearMonth,
} from "@/lib/calendar";
import { parseIsoDate, toIsoDate, toLastDayOfMonth } from "@/lib/dates";

import { CalendarDayGrid } from "./calendar-day-grid";
import { CalendarMonthGrid } from "./calendar-month-grid";
import { CalendarNav } from "./calendar-nav";
import { CalendarYearList } from "./calendar-year-list";

type CalendarDialogProps = {
  value: Date;
  /** Only year and month are chosen; the result is the month's last day. */
  monthOnly?: boolean;
  onConfirm: (date: Date) => void;
  onCancel: () => void;
};

function toYearMonth(iso: string): YearMonth {
  const date = parseIsoDate(iso);
  return { year: date.getFullYear(), month: date.getMonth() };
}

/**
 * Material 3 style date dialog in the app's language (the native one follows
 * the phone's). Choosing changes a draft, only Done commits it.
 */
export function CalendarDialog({
  value,
  monthOnly = false,
  onConfirm,
  onCancel,
}: CalendarDialogProps) {
  const { t } = useTranslation();
  const today = useToday();
  const [initial] = useState(() =>
    monthOnly ? toLastDayOfMonth(toIsoDate(value)) : toIsoDate(value),
  );
  const [draft, setDraft] = useState(initial);
  const [view, setView] = useState(() => toYearMonth(initial));
  const [choosingYear, setChoosingYear] = useState(false);

  const years = yearRange(today, initial);
  const firstYear = years[0];
  const lastYear = years[years.length - 1];

  const selectYear = (year: number) => {
    // In month mode the result stays the last day, also in a leap February.
    setDraft(
      monthOnly
        ? toMonthEndIso(year, toYearMonth(draft).month)
        : moveToYear(draft, year),
    );
    setView({ year, month: view.month });
    setChoosingYear(false);
  };

  const step = (delta: number) => {
    if (monthOnly) selectYear(view.year + delta);
    else setView(shiftMonth(view, delta));
  };

  const atStart = view.year === firstYear && (monthOnly || view.month === 0);
  const atEnd = view.year === lastYear && (monthOnly || view.month === 11);

  return (
    <Modal
      transparent
      statusBarTranslucent
      navigationBarTranslucent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View className="flex-1 items-center justify-center px-3 py-10">
        <Pressable
          accessible={false}
          onPress={onCancel}
          className="absolute inset-0 bg-black/50"
        />
        <View className="max-h-full w-full max-w-[360px] shrink rounded-[28px] bg-card p-3">
          <Text
            accessibilityRole="header"
            accessibilityLiveRegion="polite"
            className="px-3 pb-2 pt-3 text-2xl text-foreground"
          >
            {monthOnly ? formatMonthYear(draft) : formatDate(draft)}
          </Text>
          <View className="border-t border-border pt-1">
            <CalendarNav
              title={
                monthOnly
                  ? String(view.year)
                  : formatMonthYear(toMonthEndIso(view.year, view.month))
              }
              choosingYear={choosingYear}
              onToggleYears={() => setChoosingYear(!choosingYear)}
              previousLabel={t(
                monthOnly
                  ? "datePicker.previousYear"
                  : "datePicker.previousMonth",
              )}
              nextLabel={t(
                monthOnly ? "datePicker.nextYear" : "datePicker.nextMonth",
              )}
              previousDisabled={atStart}
              nextDisabled={atEnd}
              onPrevious={() => step(-1)}
              onNext={() => step(1)}
            />
          </View>

          {choosingYear ? (
            <CalendarYearList
              years={years}
              selected={view.year}
              current={parseIsoDate(today).getFullYear()}
              onSelect={selectYear}
            />
          ) : (
            <ScrollView style={{ flexGrow: 0, flexShrink: 1 }}>
              {monthOnly ? (
                <CalendarMonthGrid
                  year={view.year}
                  selected={draft}
                  today={today}
                  onSelect={(month) =>
                    setDraft(toMonthEndIso(view.year, month))
                  }
                />
              ) : (
                <CalendarDayGrid
                  view={view}
                  selected={draft}
                  today={today}
                  onSelect={setDraft}
                />
              )}
            </ScrollView>
          )}

          <View className="flex-row flex-wrap justify-end gap-2 pt-2">
            <Button
              title={t("common.cancel")}
              variant="ghost"
              onPress={onCancel}
              className="min-h-[48px]"
            />
            <Button
              title={t("common.done")}
              variant="ghost"
              onPress={() => onConfirm(parseIsoDate(draft))}
              className="min-h-[48px]"
            />
          </View>
        </View>
      </View>
    </Modal>
  );
}
