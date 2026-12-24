import { router } from "expo-router";
import { useTranslation } from "react-i18next";

import { LoadingView } from "@/components/feedback/loading-view";
import { StateView } from "@/components/feedback/state-view";
import { useMedicineFilter } from "@/features/medicines/hooks/list/use-medicine-filter";
import { useConfirmDeleteMedicine } from "@/features/medicines/hooks/use-confirm-delete-medicine";
import { useMedicineList } from "@/features/medicines/hooks/list/use-medicine-list";
import { MedicineListView } from "@/features/medicines/ui/views/medicine-list-view";
import { filterMedicines } from "@/features/medicines/utils/medicine-list";

export default function MedicinesScreen() {
  const { t, i18n } = useTranslation();
  const { data: medicines, error, isLoading } = useMedicineList();
  const { activeTagIds, isActive } = useMedicineFilter();
  const confirmDelete = useConfirmDeleteMedicine();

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
    <MedicineListView
      // Formatted texts (i18n.t outside hooks) are cached by React Compiler;
      // a new key rebuilds them after a language change.
      key={i18n.language}
      items={filterMedicines(medicines, "", activeTagIds)}
      isEmpty={medicines.length === 0}
      isFiltered={isActive}
      onAdd={() => router.push("/medicine/new")}
      onOpenMedicine={(id) =>
        router.push({ pathname: "/medicine/[id]", params: { id: String(id) } })
      }
      onDeleteMedicine={(item) => confirmDelete(item)}
    />
  );
}
