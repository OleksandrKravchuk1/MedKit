import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";

export type ScanAgainButtonProps = {
  onPress: () => void;
};

/** Android; iOS uses scan-again-button.ios.tsx (native SwiftUI button). */
export function ScanAgainButton({ onPress }: ScanAgainButtonProps) {
  const { t } = useTranslation();

  return <Button title={t("scanner.scanAgain")} onPress={onPress} size="lg" />;
}
