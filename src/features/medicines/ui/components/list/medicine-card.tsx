import { SymbolView } from "expo-symbols";
import { useTranslation } from "react-i18next";
import { Pressable, Text, View } from "react-native";

import { useThemeColors } from "@/hooks/use-theme-colors";
import { formatDate, formatDaysLeft } from "@/i18n/format";
import { cn } from "@/lib/cn";

import {
  STATUS_ICON_COLOR,
  STATUS_TEXT_CLASS,
} from "../../../constants/expiry-status-classes";
import { MEDICINE_FORM_ICON } from "../../../constants/medicine-form-icons";
import type { MedicineListItem } from "../../../types/medicine-types";
import { formatMedicineSubtitle } from "../../../utils/medicine-display";

export type MedicineCardProps = {
  item: MedicineListItem;
  onPress: () => void;
  /** Offered to screen readers as an action, in place of the swipe. */
  onDelete?: () => void;
};

/** Android; iOS uses medicine-card.ios.tsx. */
export function MedicineCard({ item, onPress, onDelete }: MedicineCardProps) {
  const { t } = useTranslation();
  const { scheme } = useThemeColors();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityActions={
        onDelete && [
          { name: "delete", label: t("medicineDetails.deleteConfirm") },
        ]
      }
      onAccessibilityAction={({ nativeEvent }) => {
        if (nativeEvent.actionName === "delete") onDelete?.();
      }}
      onPress={onPress}
      className="mx-4 flex-row items-center gap-4 rounded-2xl border border-border bg-card p-4 active:bg-subtle"
    >
      <SymbolView
        name={{ android: MEDICINE_FORM_ICON[item.form] }}
        tintColor={STATUS_ICON_COLOR[scheme][item.status]}
        size={28}
      />
      <View className="flex-1">
        <View className="flex-row items-start justify-between">
          <Text
            className="mr-2 flex-1 text-base font-semibold text-foreground"
            numberOfLines={2}
          >
            {item.name}
          </Text>
          {item.packCount > 0 ? (
            <Text className="text-sm text-muted">
              {t("common.packs", { n: item.packCount })}
            </Text>
          ) : null}
        </View>
        <Text className="mt-0.5 text-sm text-muted">
          {formatMedicineSubtitle(item)}
        </Text>
        {item.nearestExpiry && item.daysLeft !== null ? (
          <Text
            className={cn(
              "mt-1 text-sm font-medium",
              STATUS_TEXT_CLASS[item.status],
            )}
          >
            {t("expiry.until", { date: formatDate(item.nearestExpiry) })} ·{" "}
            {formatDaysLeft(item.daysLeft)}
          </Text>
        ) : (
          <Text className="mt-1 text-sm text-muted">
            {t("medicineList.noActivePackages")}
          </Text>
        )}
      </View>
    </Pressable>
  );
}
