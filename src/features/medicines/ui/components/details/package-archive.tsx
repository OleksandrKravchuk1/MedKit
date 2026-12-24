import { SymbolView } from "expo-symbols";
import { type ReactNode, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, Text, View } from "react-native";

import { useThemeColors } from "@/hooks/use-theme-colors";

type PackageArchiveProps = {
  count: number;
  children: ReactNode;
};

/** Android archive of used and discarded packages, collapsed by default. */
export function PackageArchive({ count, children }: PackageArchiveProps) {
  const { t } = useTranslation();
  const { colors } = useThemeColors();
  const [expanded, setExpanded] = useState(false);

  return (
    <View className="gap-2">
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded }}
        onPress={() => setExpanded((open) => !open)}
        className="min-h-12 flex-row items-center justify-between rounded-xl active:bg-subtle"
      >
        <Text className="text-sm font-medium text-muted">
          {`${t("medicineDetails.archive")} (${count})`}
        </Text>
        <SymbolView
          name={{ android: expanded ? "expand_less" : "expand_more" }}
          tintColor={colors.muted}
          size={24}
        />
      </Pressable>
      {expanded ? children : null}
    </View>
  );
}
