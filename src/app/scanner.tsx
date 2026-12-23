import { router, Stack, useLocalSearchParams } from "expo-router";
import { useTranslation } from "react-i18next";

import { useHandleScan } from "@/features/medicines/hooks/use-handle-scan";
import { ScannerView } from "@/features/scanner/ui/views/scanner-view";

/**
 * Returns the scanned package to the medicine form it was opened from, as route
 * params. `medicineId` is set when adding a package to an existing medicine.
 */
export default function ScannerScreen() {
  const { t } = useTranslation();
  const { medicineId } = useLocalSearchParams<{ medicineId?: string }>();

  const handleScan = useHandleScan({
    currentMedicineId: medicineId ? Number(medicineId) : null,
    onAccept: ({ gtin, expiryDate, batch }, targetId) =>
      router.dismissTo({
        pathname: "/medicine/new",
        params: {
          ...(targetId !== null && { medicineId: String(targetId) }),
          gtin,
          ...(expiryDate && { expiryDate }),
          ...(batch && { batch }),
          // Makes a repeated scan of the same package a new result.
          scanId: String(Date.now()),
        },
      }),
    onCancel: () => router.back(),
  });

  return (
    <>
      <Stack.Screen
        options={{
          // iOS modals have no back button.
          unstable_headerLeftItems: () => [
            {
              type: "button",
              label: t("common.close"),
              icon: { type: "sfSymbol", name: "xmark" },
              onPress: () => router.back(),
            },
          ],
        }}
      />
      <ScannerView onScanned={handleScan} />
    </>
  );
}
