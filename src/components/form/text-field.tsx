import { useRef, useState } from "react";
import {
  Pressable,
  TextInput,
  type TextInputInstance,
  type TextInputProps,
} from "react-native";

import { useThemeColors } from "@/hooks/use-theme-colors";
import { cn } from "@/lib/cn";

import { OutlinedFieldFrame } from "./field";

type TextFieldProps = TextInputProps & {
  label: string;
  /** i18n key of the validation message. */
  error?: string;
};

export function TextField({
  label,
  error,
  editable = true,
  onFocus,
  onBlur,
  ...inputProps
}: TextFieldProps) {
  const { colors } = useThemeColors();
  const input = useRef<TextInputInstance>(null);
  const [focused, setFocused] = useState(false);

  return (
    // Not accessible: screen readers go straight to the input inside.
    <Pressable
      accessible={false}
      disabled={!editable}
      onPress={() => input.current?.focus()}
    >
      <OutlinedFieldFrame
        label={label}
        error={error}
        disabled={!editable}
        focused={focused}
      >
        <TextInput
          ref={input}
          accessibilityLabel={label}
          placeholderTextColor={colors.placeholder}
          underlineColorAndroid="transparent"
          editable={editable}
          onFocus={(event) => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            onBlur?.(event);
          }}
          // text-[16px] instead of text-sm/base: those also set lineHeight,
          // which makes iOS text inputs shift vertically while typing.
          className={cn(
            "px-0 py-[8px] text-[16px]",
            editable ? "text-foreground" : "text-muted",
          )}
          {...inputProps}
        />
      </OutlinedFieldFrame>
    </Pressable>
  );
}
