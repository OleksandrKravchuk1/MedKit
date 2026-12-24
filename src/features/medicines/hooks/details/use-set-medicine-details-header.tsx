import { useNavigation } from "expo-router";
import type { NativeStackNavigationOptions } from "expo-router/native-stack";
import { useLayoutEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Platform } from "react-native";

import { Button } from "@/components/ui/button";

type MedicineDetailsHeaderOptions = {
  title: string | undefined;
  onEdit: () => void;
};

/**
 * Header of the medicine details screen, set once the medicine is loaded.
 * iOS: the name as the title and an "Edit" bar button. Android: an "Edit" text
 * button only; the route's default title stays, as a long name would be cut off
 * and the full one is in the card.
 */
export function useSetMedicineDetailsHeader({
  title,
  onEdit,
}: MedicineDetailsHeaderOptions) {
  const navigation = useNavigation();
  const { t } = useTranslation();
  const handlers = useRef({ onEdit });

  useLayoutEffect(() => {
    handlers.current = { onEdit };
  });

  useLayoutEffect(() => {
    if (title === undefined) return;
    const label = t("medicineDetails.edit");
    const edit = () => handlers.current.onEdit();

    const options: NativeStackNavigationOptions =
      Platform.OS === "android"
        ? {
            headerRight: () => (
              <Button title={label} variant="ghost" size="sm" onPress={edit} />
            ),
          }
        : {
            title,
            unstable_headerRightItems: () => [
              { type: "button", label, onPress: edit },
            ],
          };
    navigation.setOptions(options);
  }, [navigation, title, t]);
}
