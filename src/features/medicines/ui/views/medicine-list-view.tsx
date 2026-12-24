import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import type { SwipeableMethods } from "react-native-gesture-handler/ReanimatedSwipeable";

import { StateView } from "@/components/feedback/state-view";

import type { MedicineListItem } from "../../types/medicine-types";
import { MedicineFilterEmptyState } from "../components/filter/medicine-filter-empty-state";
import { AddMedicineFab } from "../components/list/add-medicine-fab";
import { SwipeableMedicineCard } from "../components/list/swipeable-medicine-card";

export type MedicineListViewProps = {
  items: MedicineListItem[];
  isEmpty: boolean;
  isFiltered: boolean;
  onAdd: () => void;
  onOpenMedicine: (id: number) => void;
  onDeleteMedicine: (item: MedicineListItem) => void;
};

export function MedicineListView({
  items,
  isEmpty,
  isFiltered,
  onAdd,
  onOpenMedicine,
  onDeleteMedicine,
}: MedicineListViewProps) {
  const { t } = useTranslation();
  const openCardRef = useRef<SwipeableMethods>(null);

  // Only one card stays open, as in a native list.
  const handleCardOpen = (card: SwipeableMethods) => {
    if (openCardRef.current !== card) openCardRef.current?.close();
    openCardRef.current = card;
  };

  if (isEmpty) {
    return (
      <View className="flex-1 bg-background">
        <StateView
          icon="medical_services"
          title={t("medicineList.emptyTitle")}
          description={t("medicineList.emptyDescription")}
        />
        <AddMedicineFab onPress={onAdd} />
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <FlatList
        className="flex-1 bg-background"
        contentInsetAdjustmentBehavior="automatic"
        data={items}
        keyExtractor={(item) => String(item.id)}
        contentContainerClassName="pt-4 pb-6 android:pb-24"
        ListEmptyComponent={
          isFiltered ? <MedicineFilterEmptyState /> : undefined
        }
        renderItem={({ item }) => (
          <View className="mb-3">
            <SwipeableMedicineCard
              item={item}
              onPress={() => onOpenMedicine(item.id)}
              onDelete={() => onDeleteMedicine(item)}
              onOpen={handleCardOpen}
            />
          </View>
        )}
      />
      <AddMedicineFab onPress={onAdd} />
    </GestureHandlerRootView>
  );
}
