import { router, Stack, useLocalSearchParams } from "expo-router";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";

import { LoadingView } from "@/components/feedback/loading-view";
import { StateView } from "@/components/feedback/state-view";
import { MedicineForm } from "@/features/medicines/ui/views/medicine-form";
import { EMPTY_MEDICINE_FORM } from "@/features/medicines/constants/medicine-form-constants";
import { createMedicineWithPackage } from "@/features/medicines/mutations/medicine-mutations";
import { addPackage } from "@/features/medicines/mutations/package-mutations";
import {
  toFormValues,
  toMedicineInput,
  toPackageInput,
} from "@/features/medicines/utils/medicine-form-mappers";
import { useMedicine } from "@/features/medicines/hooks/details/use-medicine";
import type { ScannedProduct } from "@/features/scanner/types/scanner-types";
import { runSafely } from "@/lib/alerts";

/**
 * /medicine/new                 — create a medicine with its first package.
 * /medicine/new?medicineId=<id> — add a package to an existing medicine.
 * The scanner returns here with the scanned package in the other params.
 */
export default function NewMedicineScreen() {
  const { medicineId } = useLocalSearchParams<{ medicineId?: string }>();
  const scanned = useScannedProduct();
  const { t } = useTranslation();

  return medicineId ? (
    <>
      <Stack.Screen options={{ title: t("navigation.newPackage") }} />
      <AddPackageForm
        // Remount if a scan switches to another medicine: defaultValues are read once.
        key={medicineId}
        medicineId={Number(medicineId)}
        scanned={scanned}
      />
    </>
  ) : (
    <CreateMedicineForm scanned={scanned} />
  );
}

/** Package returned by the scanner; a new object only after a new scan. */
function useScannedProduct(): ScannedProduct | null {
  const { gtin, expiryDate, batch, scanId } = useLocalSearchParams<{
    gtin?: string;
    expiryDate?: string;
    batch?: string;
    scanId?: string;
  }>();

  return useMemo(
    () =>
      gtin && scanId
        ? { gtin, expiryDate: expiryDate ?? null, batch: batch ?? null }
        : null,
    [gtin, expiryDate, batch, scanId],
  );
}

function CreateMedicineForm({ scanned }: { scanned: ScannedProduct | null }) {
  const { t } = useTranslation();

  return (
    <MedicineForm
      mode="create"
      defaultValues={EMPTY_MEDICINE_FORM}
      submitLabel={t("medicineForm.submitCreate")}
      onSubmit={(values) =>
        runSafely(
          () =>
            createMedicineWithPackage(
              toMedicineInput(values),
              toPackageInput(values),
            ),
          t("medicineForm.saveFailed"),
        )
      }
      onScan={() => router.push("/scanner")}
      scanned={scanned}
      onClose={() => router.back()}
    />
  );
}

function AddPackageForm({
  medicineId,
  scanned,
}: {
  medicineId: number;
  scanned: ScannedProduct | null;
}) {
  const { t } = useTranslation();
  const { data, error, isLoading } = useMedicine(medicineId);

  if (error) {
    return (
      <StateView
        tone="error"
        title={t("medicineDetails.loadFailed")}
        description={error.message}
      />
    );
  }
  if (isLoading) return <LoadingView />;
  if (!data) return <StateView title={t("medicineDetails.notFoundTitle")} />;

  const { medicine, tags } = data;

  return (
    <MedicineForm
      mode="create"
      addingPackage
      defaultValues={toFormValues(medicine, tags)}
      submitLabel={t("medicineForm.submitAddPackage")}
      onSubmit={(values) =>
        runSafely(
          () => addPackage(medicine.id, toPackageInput(values), values.barcode),
          t("medicineForm.saveFailed"),
        )
      }
      onScan={() =>
        router.push({
          pathname: "/scanner",
          params: { medicineId: String(medicine.id) },
        })
      }
      scanned={scanned}
      onClose={() => router.back()}
    />
  );
}
