import {
  Button,
  HStack,
  Image,
  Spacer,
  SwipeActions,
  Text,
  VStack,
} from "@expo/ui/swift-ui";
import {
  font,
  foregroundStyle,
  frame,
  lineLimit,
} from "@expo/ui/swift-ui/modifiers";
import { useTranslation } from "react-i18next";
import { PlatformColor } from "react-native";

import { formatDaysLeft } from "@/i18n/format";

import { STATUS_SYSTEM_COLOR } from "../../../constants/expiry-status-colors";
import { MEDICINE_FORM_SYMBOL } from "../../../constants/medicine-form-symbols";
import { formatMedicineSubtitle } from "../../../utils/medicine-display";
import type { MedicineListRowProps } from "./medicine-list-row";

const labelText = foregroundStyle(PlatformColor("label"));
const secondaryLabelText = foregroundStyle(PlatformColor("secondaryLabel"));
const tertiaryLabelText = foregroundStyle(PlatformColor("tertiaryLabel"));

export function MedicineListRow({
  item,
  onPress,
  onDelete,
}: MedicineListRowProps) {
  const { t } = useTranslation();
  const daysText = foregroundStyle(STATUS_SYSTEM_COLOR[item.status]);
  const subtitle = [
    formatMedicineSubtitle(item),
    item.packCount > 0 ? t("common.packs", { n: item.packCount }) : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <SwipeActions>
      <Button onPress={onPress}>
        <HStack spacing={12}>
          <Image
            systemName={MEDICINE_FORM_SYMBOL[item.form]}
            size={20}
            modifiers={[
              frame({ width: 28 }),
              foregroundStyle(STATUS_SYSTEM_COLOR[item.status]),
            ]}
          />
          <VStack alignment="leading" spacing={2}>
            <Text modifiers={[labelText, lineLimit(2)]}>{item.name}</Text>
            <Text
              modifiers={[font({ textStyle: "footnote" }), secondaryLabelText]}
            >
              {subtitle}
            </Text>
          </VStack>
          <Spacer />
          {item.nearestExpiry && item.daysLeft !== null ? (
            <VStack alignment="trailing" spacing={2}>
              <Text modifiers={[font({ textStyle: "subheadline" }), daysText]}>
                {formatDaysLeft(item.daysLeft)}
              </Text>
            </VStack>
          ) : (
            <Text
              modifiers={[font({ textStyle: "footnote" }), secondaryLabelText]}
            >
              {t("medicineList.noActivePackages")}
            </Text>
          )}
          <Image
            systemName="chevron.right"
            size={13}
            modifiers={[tertiaryLabelText]}
          />
        </HStack>
      </Button>
      <SwipeActions.Actions edge="trailing">
        <Button
          label={t("medicineDetails.deleteConfirm")}
          systemImage="trash"
          role="destructive"
          onPress={onDelete}
        />
      </SwipeActions.Actions>
    </SwipeActions>
  );
}
