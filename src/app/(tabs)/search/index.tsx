import { router, Stack } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FlatList, View } from "react-native";

import { LoadingView } from "@/components/feedback/loading-view";
import { StateView } from "@/components/feedback/state-view";
import { MedicineCard } from "@/features/medicines/ui/components/list/medicine-card";
import { useMedicineList } from "@/features/medicines/hooks/list/use-medicine-list";
import { filterMedicines } from "@/features/medicines/utils/medicine-list";

export default function SearchScreen() {
  const { t, i18n } = useTranslation();
  const { data: medicines, error, isLoading } = useMedicineList();
  const [query, setQuery] = useState("");

  const trimmed = query.trim();
  const results = trimmed ? filterMedicines(medicines, trimmed, []) : [];

  if (error) {
    return (
      <StateView
        tone="error"
        title={t("medicineList.loadFailed")}
        description={error.message}
      />
    );
  }

  if (isLoading) return <LoadingView />;

  return (
    <>
      <Stack.Screen
        options={{
          headerSearchBarOptions: {
            placeholder: t("search.placeholder"),
            onChangeText: (e) => setQuery(e.nativeEvent.text),
            onCancelButtonPress: () => setQuery(""),
            hideWhenScrolling: false,
          },
        }}
      />
      <FlatList
        // Formatted texts (i18n.t outside hooks) are cached by React Compiler;
        // a new key rebuilds them after a language change.
        key={i18n.language}
        className="flex-1 bg-background"
        contentInsetAdjustmentBehavior="automatic"
        contentContainerClassName="pb-6 pt-4"
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        data={results}
        keyExtractor={(item) => String(item.id)}
        ListEmptyComponent={
          trimmed ? (
            <StateView
              icon="search_off"
              title={t("search.noResultsTitle")}
              description={t("search.noResultsDescription")}
            />
          ) : (
            <StateView
              icon="search"
              title={t("search.hintTitle")}
              description={t("search.hintDescription")}
            />
          )
        }
        renderItem={({ item }) => (
          <View className="mb-3">
            <MedicineCard
              item={item}
              onPress={() =>
                router.push({
                  pathname: "/medicine/[id]",
                  params: { id: String(item.id) },
                })
              }
            />
          </View>
        )}
      />
    </>
  );
}
