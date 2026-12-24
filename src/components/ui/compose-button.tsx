import {
  Button,
  CircularProgressIndicator,
  Text,
} from "@expo/ui/jetpack-compose";
import {
  defaultMinSize,
  fillMaxWidth,
  size,
} from "@expo/ui/jetpack-compose/modifiers";

import { useThemeColors } from "@/hooks/use-theme-colors";

import { ComposeHost } from "./compose-host";

type ComposeButtonProps = {
  title: string;
  onPress: () => void;
  loading?: boolean;
};

/** Full-width Material 3 button for the main action of a screen (Android only). */
export function ComposeButton({
  title,
  onPress,
  loading = false,
}: ComposeButtonProps) {
  const { colors } = useThemeColors();

  return (
    <ComposeHost matchContents={{ vertical: true }}>
      <Button
        onClick={onPress}
        enabled={!loading}
        modifiers={[fillMaxWidth(), defaultMinSize({ minHeight: 56 })]}
      >
        {loading ? (
          <CircularProgressIndicator
            color={colors.muted}
            modifiers={[size(24, 24)]}
          />
        ) : (
          <Text style={{ typography: "titleMedium" }}>{title}</Text>
        )}
      </Button>
    </ComposeHost>
  );
}
