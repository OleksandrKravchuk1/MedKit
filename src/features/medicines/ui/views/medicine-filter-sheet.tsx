import { useTranslation } from "react-i18next";
import {
  Pressable,
  ScrollView,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { SheetCloseButton } from "@/components/ui/sheet-close-button";
import { TagSelectRow } from "@/features/tags/ui/components/tag-select-row";
import { useThemeColors } from "@/hooks/use-theme-colors";

import { useMedicineFilter } from "../../hooks/list/use-medicine-filter";

const EDGE_GAP = 20;
// The sheet is sized to its content, so a long list needs its own limit.
const LIST_MAX_HEIGHT_RATIO = 0.6;

export type MedicineFilterSheetProps = {
  onClose: () => void;
};

export function MedicineFilterSheet({ onClose }: MedicineFilterSheetProps) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const { colors } = useThemeColors();
  const { height } = useWindowDimensions();
  const { tags, tagsLoaded, tagIds, isActive, toggleTag, reset } =
    useMedicineFilter();

  const bottomGap = insets.bottom + EDGE_GAP;

  if (!tagsLoaded) return null;

  return (
    <View
      className="bg-background"
      style={{ paddingHorizontal: EDGE_GAP, paddingBottom: bottomGap }}
    >
      <View className="flex-row items-center justify-between pb-5 pt-7">
        <Text
          accessibilityRole="header"
          className="mr-4 flex-1 text-3xl font-bold text-foreground"
          numberOfLines={1}
        >
          {t("medicineFilter.title")}
        </Text>
        {/* In the header: the sheet keeps its height when it appears. */}
        {isActive ? (
          <Pressable
            accessibilityRole="button"
            onPress={reset}
            android_ripple={{ color: colors.border }}
            className="mr-2 min-h-[48px] shrink justify-center rounded-lg px-2"
          >
            <Text className="text-sm font-semibold text-primary">
              {t("medicineList.resetFilters")}
            </Text>
          </Pressable>
        ) : null}
        <SheetCloseButton onPress={onClose} />
      </View>

      {tags.length === 0 ? (
        <Text className="py-8 text-center text-lg text-muted">
          {t("medicineFilter.noTags")}
        </Text>
      ) : (
        <View className="overflow-hidden rounded-3xl bg-card">
          <ScrollView
            // Lets the list scroll inside the bottom sheet.
            nestedScrollEnabled
            style={{
              flexGrow: 0,
              maxHeight: Math.round(height * LIST_MAX_HEIGHT_RATIO),
            }}
          >
            {tags.map((tag, index) => (
              <TagSelectRow
                key={tag.id}
                tag={tag}
                selected={tagIds.includes(tag.id)}
                onPress={() => toggleTag(tag.id)}
                separator={index > 0}
              />
            ))}
          </ScrollView>
        </View>
      )}
    </View>
  );
}
