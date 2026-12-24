import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";

import { useThemeColors } from "@/hooks/use-theme-colors";
import { cn } from "@/lib/cn";
import { canStep, stepValue } from "@/lib/stepper";

import { OutlinedFieldFrame } from "./field";

type StepperProps = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  onBlur?: () => void;
  min?: number;
  max?: number;
  /** i18n key of the validation message. */
  error?: string;
};

/** Integer input with −/+ buttons. Typing an empty value yields 0 so validation can flag it. */
export function Stepper({
  label,
  value,
  onChange,
  onBlur,
  min = 1,
  max = 999,
  error,
}: StepperProps) {
  const [focused, setFocused] = useState(false);

  return (
    <OutlinedFieldFrame label={label} error={error} focused={focused}>
      <View className="flex-row items-center">
        <StepButton
          delta={-1}
          accessibilityLabel={`${label} −1`}
          disabled={!canStep(value, -1, min, max)}
          onPress={() => onChange(stepValue(value, -1, min, max))}
        />
        <TextInput
          accessibilityLabel={label}
          value={value ? String(value) : ""}
          onChangeText={(text) => {
            const n = parseInt(text.replace(/\D/g, ""), 10);
            onChange(Number.isNaN(n) ? 0 : n);
          }}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            onBlur?.();
          }}
          keyboardType="number-pad"
          maxLength={String(max).length}
          underlineColorAndroid="transparent"
          className="min-h-[48px] flex-1 p-0 text-center text-[16px] text-foreground"
        />
        <StepButton
          delta={1}
          accessibilityLabel={`${label} +1`}
          disabled={!canStep(value, 1, min, max)}
          onPress={() => onChange(stepValue(value, 1, min, max))}
        />
      </View>
    </OutlinedFieldFrame>
  );
}

type StepButtonProps = {
  delta: 1 | -1;
  accessibilityLabel: string;
  disabled: boolean;
  onPress: () => void;
};

function StepButton({
  delta,
  accessibilityLabel,
  disabled,
  onPress,
}: StepButtonProps) {
  const { colors } = useThemeColors();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      className={cn(
        "h-[48px] w-[48px] items-center justify-center rounded-full active:bg-subtle",
        disabled && "opacity-40",
      )}
    >
      <SymbolView
        name={
          delta < 0
            ? { ios: "minus", android: "remove", web: "remove" }
            : { ios: "plus", android: "add", web: "add" }
        }
        tintColor={colors.primary}
        size={24}
        fallback={
          <Text className="text-2xl text-primary">{delta < 0 ? "−" : "+"}</Text>
        }
      />
    </Pressable>
  );
}
