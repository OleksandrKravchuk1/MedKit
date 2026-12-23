import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";

/**
 * Aiming frame with a hint over the camera preview. A visual guide only:
 * the camera reads codes anywhere in the preview. White on any theme, since
 * it lies on the camera image.
 */
export function ScanFrame() {
  const { t } = useTranslation();

  return (
    <View
      pointerEvents="none"
      className="absolute inset-0 items-center justify-center gap-6 px-8"
    >
      <View className="aspect-square w-full max-w-[280px] rounded-3xl border-4 border-white" />
      <Text className="overflow-hidden rounded-xl bg-black/60 px-4 py-2 text-center text-white">
        {t("scanner.hint")}
      </Text>
    </View>
  );
}
