import { useTranslation } from "react-i18next";

import type { Medicine } from "@/db/schema";
import { confirmDestructive, runSafely } from "@/lib/alerts";

import { deleteMedicine } from "../mutations/medicine-mutations";

export function useConfirmDeleteMedicine() {
  const { t } = useTranslation();

  return (medicine: Pick<Medicine, "id" | "name">, beforeDelete?: () => void) =>
    confirmDestructive({
      title: t("medicineDetails.deleteConfirmTitle"),
      message: t("medicineDetails.deleteConfirmMessage", {
        name: medicine.name,
      }),
      confirmLabel: t("medicineDetails.deleteConfirm"),
      onConfirm: () => {
        beforeDelete?.();
        runSafely(() => deleteMedicine(medicine.id));
      },
    });
}
