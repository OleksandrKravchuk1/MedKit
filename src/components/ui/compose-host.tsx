import { Host, type HostProps } from "@expo/ui/jetpack-compose";

import { composeColors } from "@/constants/compose-colors";
import { useThemeColors } from "@/hooks/use-theme-colors";

type ComposeHostProps = Omit<
  HostProps,
  "colorScheme" | "seedColor" | "colorOverrides"
>;

/**
 * Entry point for native Android (Jetpack Compose) elements, in MedKit
 * colours. Android only: import it from files that have an `.ios.tsx` twin.
 */
export function ComposeHost(props: ComposeHostProps) {
  const { scheme, colors } = useThemeColors();

  return (
    <Host
      {...props}
      colorScheme={scheme}
      seedColor={colors.primary}
      colorOverrides={composeColors[scheme]}
    />
  );
}
