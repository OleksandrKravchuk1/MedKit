import { TimePickerDialog as ComposeTimePickerDialog } from "@expo/ui/jetpack-compose";
import { useTranslation } from "react-i18next";

import { ComposeHost } from "@/components/ui/compose-host";
import { useThemeColors } from "@/hooks/use-theme-colors";

type TimePickerDialogProps = {
  value: Date;
  onChange: (date: Date) => void;
  onClose: () => void;
};

/** Android only: Material 24-hour time dialog, open while rendered. */
export function TimePickerDialog({
  value,
  onChange,
  onClose,
}: TimePickerDialogProps) {
  const { t } = useTranslation();
  const { colors } = useThemeColors();

  return (
    <ComposeHost matchContents>
      <ComposeTimePickerDialog
        initialDate={value.toISOString()}
        is24Hour
        confirmButtonLabel={t("common.done")}
        dismissButtonLabel={t("common.cancel")}
        color={colors.primary}
        elementColors={{
          containerColor: colors.card,
          // Selected segment and dial number: white on primary.
          selectorColor: colors.primary,
          clockDialSelectedContentColor: "#FFFFFF",
          timeSelectorSelectedContainerColor: colors.primary,
          timeSelectorSelectedContentColor: "#FFFFFF",
          clockDialColor: colors.border,
          clockDialContentColor: colors.foreground,
          timeSelectorContainerColor: colors.border,
          timeSelectorContentColor: colors.foreground,
        }}
        onDateSelected={(date) => {
          onClose();
          onChange(date);
        }}
        onDismissRequest={onClose}
      />
    </ComposeHost>
  );
}
