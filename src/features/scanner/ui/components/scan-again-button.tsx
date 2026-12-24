import { useTranslation } from "react-i18next";

import { ComposeButton } from "@/components/ui/compose-button";

export type ScanAgainButtonProps = {
  onPress: () => void;
};

/** Android (Material 3); iOS uses scan-again-button.ios.tsx (SwiftUI). */
export function ScanAgainButton({ onPress }: ScanAgainButtonProps) {
  const { t } = useTranslation();

  return <ComposeButton title={t("scanner.scanAgain")} onPress={onPress} />;
}
