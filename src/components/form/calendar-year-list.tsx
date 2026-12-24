import { useRef } from "react";
import { ScrollView, View, type ScrollViewInstance } from "react-native";

import { CalendarCell } from "./calendar-cell";

/** Keeps a row above the selected year visible. */
const SCROLL_OFFSET = 96;

type CalendarYearListProps = {
  years: number[];
  selected: number;
  current: number;
  onSelect: (year: number) => void;
};

/** Scrollable years, three in a row, opened at the selected one. */
export function CalendarYearList({
  years,
  selected,
  current,
  onSelect,
}: CalendarYearListProps) {
  const scrollRef = useRef<ScrollViewInstance>(null);

  return (
    <ScrollView
      ref={scrollRef}
      style={{ height: 264, flexGrow: 0, flexShrink: 1 }}
      contentContainerClassName="flex-row flex-wrap"
    >
      {years.map((year) => (
        <View
          key={year}
          className="min-h-[48px] w-1/3 flex-row"
          onLayout={
            year === selected
              ? (event) =>
                  scrollRef.current?.scrollTo({
                    y: event.nativeEvent.layout.y - SCROLL_OFFSET,
                    animated: false,
                  })
              : undefined
          }
        >
          <CalendarCell
            label={String(year)}
            accessibilityLabel={String(year)}
            selected={year === selected}
            current={year === current}
            onPress={() => onSelect(year)}
            shapeClassName="min-h-[40px] w-[80px] py-2"
          />
        </View>
      ))}
    </ScrollView>
  );
}
