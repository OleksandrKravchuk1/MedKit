import { Button, Host, Text } from "@expo/ui/swift-ui";
import { buttonStyle, controlSize, frame } from "@expo/ui/swift-ui/modifiers";
import { useTranslation } from "react-i18next";

import type { ScanAgainButtonProps } from "./scan-again-button";

/** Full-width native button, same style as on the onboarding screen. */
export function ScanAgainButton({ onPress }: ScanAgainButtonProps) {
  const { t } = useTranslation();

  return (
    <Host matchContents={{ vertical: true }}>
      <Button
        onPress={onPress}
        modifiers={[buttonStyle("borderedProminent"), controlSize("large")]}
      >
        <Text modifiers={[frame({ maxWidth: Infinity })]}>
          {t("scanner.scanAgain")}
        </Text>
      </Button>
    </Host>
  );
}
