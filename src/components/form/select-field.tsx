import {
  DropdownMenuItem,
  ExposedDropdownMenu,
  ExposedDropdownMenuBox,
  Icon,
  OutlinedTextField,
  Text,
  useNativeState,
} from "@expo/ui/jetpack-compose";
import { fillMaxWidth, menuAnchor } from "@expo/ui/jetpack-compose/modifiers";
import { useEffect, useState } from "react";
import { View, type ImageSourcePropType } from "react-native";

import { ComposeHost } from "@/components/ui/compose-host";
import { useThemeColors } from "@/hooks/use-theme-colors";

import { FieldError } from "./field";

const ARROW_ICON = require("../../../assets/icons/arrow-drop-down.xml");
const CHECK_ICON = require("../../../assets/icons/check.xml");

export type SelectOption<T extends string> = {
  value: T;
  label: string;
  /** Android XML vector drawable. */
  icon?: ImageSourcePropType;
};

type SelectFieldProps<T extends string> = {
  label: string;
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  disabled?: boolean;
  /** i18n key of the validation message. */
  error?: string;
};

/** Material 3 exposed dropdown menu for choosing one option (Android only). */
export function SelectField<T extends string>({
  label,
  value,
  options,
  onChange,
  disabled = false,
  error,
}: SelectFieldProps<T>) {
  const { colors } = useThemeColors();
  const [expanded, setExpanded] = useState(false);
  const selected = options.find((option) => option.value === value);
  const shown = selected?.label ?? "";

  // The native field keeps its own text: follow value and language changes.
  const text = useNativeState(shown);
  useEffect(() => {
    text.set(shown);
  }, [text, shown]);

  const open = expanded && !disabled;

  return (
    <View>
      <ComposeHost
        matchContents={{ vertical: true }}
        ignoreSafeAreaKeyboardInsets
        // 56dp field plus the 8dp the label takes above the border.
        style={{ width: "100%", minHeight: 64 }}
      >
        <ExposedDropdownMenuBox
          expanded={open}
          onExpandedChange={(next) => setExpanded(next && !disabled)}
          modifiers={[fillMaxWidth()]}
        >
          <OutlinedTextField
            value={text}
            readOnly
            singleLine
            enabled={!disabled}
            isError={!!error}
            modifiers={[
              fillMaxWidth(),
              menuAnchor("primaryNotEditable", !disabled),
            ]}
          >
            <OutlinedTextField.Label>
              {/* Expo's Text ignores the slot's style: set the floating label size. */}
              <Text style={{ typography: "bodySmall" }}>{label}</Text>
            </OutlinedTextField.Label>
            {selected?.icon ? (
              <OutlinedTextField.LeadingIcon>
                <Icon source={selected.icon} size={24} />
              </OutlinedTextField.LeadingIcon>
            ) : null}
            <OutlinedTextField.TrailingIcon>
              <Icon source={ARROW_ICON} size={24} />
            </OutlinedTextField.TrailingIcon>
          </OutlinedTextField>
          <ExposedDropdownMenu
            expanded={open}
            onDismissRequest={() => setExpanded(false)}
            containerColor={colors.card}
          >
            {options.map((option) => {
              const isSelected = option.value === value;
              const iconColor = isSelected ? colors.primary : colors.muted;
              return (
                <DropdownMenuItem
                  key={option.value}
                  // Always a full object: native cannot take it back to undefined.
                  elementColors={{
                    textColor: isSelected ? colors.primary : colors.foreground,
                    leadingIconColor: iconColor,
                    trailingIconColor: iconColor,
                    disabledTextColor: colors.muted,
                    disabledLeadingIconColor: colors.muted,
                    disabledTrailingIconColor: colors.muted,
                  }}
                  onClick={() => {
                    setExpanded(false);
                    onChange(option.value);
                  }}
                >
                  <DropdownMenuItem.Text>
                    <Text>{option.label}</Text>
                  </DropdownMenuItem.Text>
                  {option.icon ? (
                    <DropdownMenuItem.LeadingIcon>
                      <Icon source={option.icon} size={24} />
                    </DropdownMenuItem.LeadingIcon>
                  ) : null}
                  {isSelected ? (
                    <DropdownMenuItem.TrailingIcon>
                      <Icon source={CHECK_ICON} size={24} />
                    </DropdownMenuItem.TrailingIcon>
                  ) : null}
                </DropdownMenuItem>
              );
            })}
          </ExposedDropdownMenu>
        </ExposedDropdownMenuBox>
      </ComposeHost>
      <FieldError message={error} />
    </View>
  );
}
