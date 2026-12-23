import { CameraView } from "expo-camera";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { View } from "react-native";

import { LoadingView } from "@/components/feedback/loading-view";
import { StateView } from "@/components/feedback/state-view";
import { Button } from "@/components/ui/button";

import { SCANNED_BARCODE_TYPES } from "../../constants/scanner-constants";
import { useCameraAccess } from "../../hooks/use-camera-access";
import type { ScannedCode } from "../../types/scanner-types";
import { ScanFrame } from "../components/scan-frame";
import { ScanResultPanel } from "../components/scan-result-panel";

/** Camera with an aiming frame; stops at the first code and shows it. */
export function ScannerView() {
  const { t } = useTranslation();
  const { granted, canAskAgain, enable } = useCameraAccess();
  const [code, setCode] = useState<ScannedCode | null>(null);
  const [mountError, setMountError] = useState<string | null>(null);

  if (granted === null) return <LoadingView />;

  if (!granted) {
    return (
      <StateView
        title={t("scanner.permissionTitle")}
        description={t("scanner.permissionDescription")}
        action={
          <Button
            title={
              canAskAgain ? t("scanner.continue") : t("scanner.openSettings")
            }
            onPress={() => void enable()}
          />
        }
      />
    );
  }

  if (mountError !== null) {
    return (
      <StateView
        tone="error"
        title={t("scanner.cameraFailed")}
        description={mountError}
      />
    );
  }

  return (
    <View className="flex-1 bg-black">
      <CameraView
        style={{ flex: 1 }}
        barcodeScannerSettings={{ barcodeTypes: SCANNED_BARCODE_TYPES }}
        // The camera reports the same code many times a second: the first one
        // wins, and scanning is off until "scan again".
        onBarcodeScanned={
          code
            ? undefined
            : ({ type, data }) => setCode((prev) => prev ?? { type, data })
        }
        onMountError={({ message }) => setMountError(message)}
      />
      {code ? (
        <ScanResultPanel code={code} onScanAgain={() => setCode(null)} />
      ) : (
        <ScanFrame />
      )}
    </View>
  );
}
