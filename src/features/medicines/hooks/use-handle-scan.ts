import { eq } from "drizzle-orm";
import { useTranslation } from "react-i18next";

import { db } from "@/db/client";
import { medicines } from "@/db/schema";
import type { ScannedProduct } from "@/features/scanner/types/scanner-types";
import { confirmAction, runSafely } from "@/lib/alerts";

import { matchScan } from "../utils/scan-match";

type HandleScanOptions = {
  /** The medicine a package is being added to; null when creating a medicine. */
  currentMedicineId: number | null;
  /** `medicineId` is the medicine to add the package to; null for a new one. */
  onAccept: (product: ScannedProduct, medicineId: number | null) => void;
  /** The user declined the scanned package, or the lookup failed. */
  onCancel: () => void;
};

/**
 * Finds the medicine a scanned package belongs to. Asks first when the package
 * looks like a different medicine than the one it is being added to.
 */
export function useHandleScan({
  currentMedicineId,
  onAccept,
  onCancel,
}: HandleScanOptions) {
  const { t } = useTranslation();

  const handleScan = (product: ScannedProduct) => {
    const owner =
      db
        .select()
        .from(medicines)
        .where(eq(medicines.barcode, product.gtin))
        .get() ?? null;
    const current =
      currentMedicineId === null
        ? null
        : (db
            .select()
            .from(medicines)
            .where(eq(medicines.id, currentMedicineId))
            .get() ?? null);
    const accept = () =>
      onAccept(product, owner?.id ?? currentMedicineId ?? null);

    switch (matchScan(owner, current)) {
      case "match":
        accept();
        break;
      case "otherMedicine":
        confirmAction({
          title: t("scanner.otherMedicineTitle"),
          message: t("scanner.otherMedicineMessage", {
            name: owner?.name,
            current: current?.name,
          }),
          confirmLabel: t("scanner.otherMedicineConfirm"),
          onConfirm: accept,
          onCancel,
        });
        break;
      case "otherCode":
        confirmAction({
          title: t("scanner.otherCodeTitle"),
          message: t("scanner.otherCodeMessage", { current: current?.name }),
          confirmLabel: t("scanner.otherCodeConfirm"),
          onConfirm: accept,
          onCancel,
        });
        break;
    }
  };

  return (product: ScannedProduct) => {
    if (!runSafely(() => handleScan(product))) onCancel();
  };
}
