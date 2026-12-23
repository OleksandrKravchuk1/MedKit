import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import type { ScannedCode } from "../../types/scanner-types";
import { ScanAgainButton } from "./scan-again-button";

/** Invisible GS1 field separator and the symbol shown in its place. */
const GROUP_SEPARATOR = "\x1D";
const GROUP_SEPARATOR_SYMBOL = "␝";

type ScanResultPanelProps = {
  code: ScannedCode;
  onScanAgain: () => void;
};

/** Raw content of the scanned code, at the bottom of the scanner. */
export function ScanResultPanel({ code, onScanAgain }: ScanResultPanelProps) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();

  return (
    <View
      accessibilityLiveRegion="polite"
      className="absolute inset-x-0 bottom-0 gap-4 rounded-t-3xl bg-card p-6"
      style={{ paddingBottom: insets.bottom + 24 }}
    >
      <View className="gap-1">
        <Text className="text-sm text-muted">
          {code.type === "datamatrix"
            ? t("scanner.dataMatrix")
            : t("scanner.barcode")}
        </Text>
        <Text selectable className="text-lg font-semibold text-foreground">
          {code.data.replaceAll(GROUP_SEPARATOR, GROUP_SEPARATOR_SYMBOL)}
        </Text>
      </View>
      <ScanAgainButton onPress={onScanAgain} />
    </View>
  );
}
