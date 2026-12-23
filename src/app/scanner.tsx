import { router, Stack } from "expo-router";
import { useTranslation } from "react-i18next";

import { ScannerView } from "@/features/scanner/ui/views/scanner-view";

export default function ScannerScreen() {
  const { t } = useTranslation();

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
      <ScannerView />
    </>
  );
}
