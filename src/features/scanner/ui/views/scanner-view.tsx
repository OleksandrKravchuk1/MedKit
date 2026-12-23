import { CameraView } from "expo-camera";
import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { View } from "react-native";

import { LoadingView } from "@/components/feedback/loading-view";
import { StateView } from "@/components/feedback/state-view";
import { Button } from "@/components/ui/button";

import { SCANNED_BARCODE_TYPES } from "../../constants/scanner-constants";
import { useCameraAccess } from "../../hooks/use-camera-access";
import type { ScannedCode, ScannedProduct } from "../../types/scanner-types";
import { toScannedProduct } from "../../utils/scanned-product";
import { ScanFrame } from "../components/scan-frame";
import { ScanResultPanel } from "../components/scan-result-panel";

type ScannerViewProps = {
  /** Called once, with the first product code; the scanner then stays off. */
  onScanned: (product: ScannedProduct) => void;
};

/** Camera with an aiming frame; other codes are shown with "scan again". */
export function ScannerView({ onScanned }: ScannerViewProps) {
  const { t } = useTranslation();
  const { granted, canAskAgain, enable } = useCameraAccess();
  const [unrecognized, setUnrecognized] = useState<ScannedCode | null>(null);
  // The camera reports the same code many times a second, also before the next
  // render, so the lock is a ref: only the first code is handled.
  const locked = useRef(false);
  const [mountError, setMountError] = useState<string | null>(null);

  const handleCode = (code: ScannedCode) => {
    if (locked.current) return;
    locked.current = true;

    const product = toScannedProduct(code);
    if (product) onScanned(product);
    else setUnrecognized(code);
  };

  const scanAgain = () => {
    locked.current = false;
    setUnrecognized(null);
  };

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
        onBarcodeScanned={
          unrecognized
            ? undefined
            : ({ type, data }) => handleCode({ type, data })
        }
        onMountError={({ message }) => setMountError(message)}
      />
      {unrecognized ? (
        <ScanResultPanel code={unrecognized} onScanAgain={scanAgain} />
      ) : (
        <ScanFrame />
      )}
    </View>
  );
}
