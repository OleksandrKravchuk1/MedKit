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

/** Shown at the bottom of the scanner when the code is not a product code. */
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
        <Text className="text-lg font-semibold text-foreground">
          {t("scanner.notRecognized")}
        </Text>
        <Text className="text-sm text-muted">
          {t("scanner.notRecognizedDescription")}
        </Text>
        <Text selectable numberOfLines={3} className="text-sm text-muted">
          {code.data.replaceAll(GROUP_SEPARATOR, GROUP_SEPARATOR_SYMBOL)}
        </Text>
      </View>
      <ScanAgainButton onPress={onScanAgain} />
    </View>
  );
}
