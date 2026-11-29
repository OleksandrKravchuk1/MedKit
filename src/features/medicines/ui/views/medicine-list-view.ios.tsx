import { Button, ContentUnavailableView, Host, List } from "@expo/ui/swift-ui";
import { listStyle } from "@expo/ui/swift-ui/modifiers";
import { useTranslation } from "react-i18next";

import { useMedicineFilter } from "../../hooks/list/use-medicine-filter";
import { MedicineListRow } from "../components/list/medicine-list-row";
import type { MedicineListViewProps } from "./medicine-list-view";

/**
 * Medicines as a native inset-grouped SwiftUI list. "+" lives in the
 * navigation bar, so there is no FAB; empty states are system
 * ContentUnavailableViews.
 */
export function MedicineListView({
  items,
  isEmpty,
  isFiltered,
  onOpenMedicine,
  onDeleteMedicine,
}: MedicineListViewProps) {
  const { t } = useTranslation();
  const { reset } = useMedicineFilter();

  if (isEmpty) {
    return (
      <Host style={{ flex: 1 }}>
        <ContentUnavailableView
          title={t("medicineList.emptyTitle")}
          description={t("medicineList.emptyDescription")}
          systemImage="cross.case"
        />
      </Host>
    );
  }

  if (items.length === 0 && isFiltered) {
    return (
      <Host style={{ flex: 1 }}>
        <ContentUnavailableView
          title={t("medicineList.noResultsTitle")}
          description={t("medicineList.noResultsDescription")}
          systemImage="line.3.horizontal.decrease.circle"
          actions={
            <Button label={t("medicineList.resetFilters")} onPress={reset} />
          }
        />
      </Host>
    );
  }

  return (
    <Host style={{ flex: 1 }}>
      <List modifiers={[listStyle("insetGrouped")]}>
        {items.map((item) => (
          <MedicineListRow
            key={item.id}
            item={item}
            onPress={() => onOpenMedicine(item.id)}
            onDelete={() => onDeleteMedicine(item)}
          />
        ))}
      </List>
    </Host>
  );
}
