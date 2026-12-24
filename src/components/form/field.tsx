import type { ParseKeys } from "i18next";
import type { ReactNode } from "react";
import { Text, View } from "react-native";
import { useTranslation } from "react-i18next";

import { cn } from "@/lib/cn";

export function FieldLabel({ children }: { children: string }) {
  return (
    <Text className="mb-1.5 text-sm font-medium text-foreground">
      {children}
    </Text>
  );
}

/**
 * Validation message under a field. `message` is an i18n key (zod schemas use
 * keys from `validation.*`), translated here so messages follow the app language.
 */
export function FieldError({ message }: { message?: string }) {
  const { t } = useTranslation();
  if (!message) return null;
  return (
    <Text className="mt-1 text-sm text-danger">
      {t(message as ParseKeys, { defaultValue: message })}
    </Text>
  );
}

type OutlinedFieldFrameProps = {
  label: string;
  /** i18n key of the validation message. */
  error?: string;
  disabled?: boolean;
  focused?: boolean;
  children: ReactNode;
};

/**
 * Material 3 outlined field: at least 56dp high, the label sits in a notch of
 * the top border. The top edge is drawn in two pieces around the label, so
 * nothing needs a background and it works on any surface.
 * Sizes are in px: NativeWind's rem is 14, and these must match the dp of the
 * native Compose field (8dp above the border, 56dp below, 12sp label).
 */
export function OutlinedFieldFrame({
  label,
  error,
  disabled = false,
  focused = false,
  children,
}: OutlinedFieldFrameProps) {
  const thick = !disabled && (focused || !!error);
  const color = error
    ? "border-danger"
    : disabled
      ? "border-border"
      : focused
        ? "border-primary"
        : "border-input";

  return (
    <View>
      <View className="min-h-[16px] flex-row items-end">
        <View
          className={cn(
            "h-[8px] w-[12px] rounded-tl-[4px]",
            thick ? "border-l-2 border-t-2" : "border-l border-t",
            color,
          )}
        />
        <Text
          numberOfLines={1}
          className={cn(
            "shrink px-[4px] text-[12px] leading-[16px]",
            error
              ? "text-danger"
              : focused && !disabled
                ? "text-primary"
                : "text-muted",
          )}
        >
          {label}
        </Text>
        <View
          className={cn(
            "h-[8px] min-w-[12px] flex-1 rounded-tr-[4px]",
            thick ? "border-r-2 border-t-2" : "border-r border-t",
            color,
          )}
        />
      </View>
      {/*
       * The body overlaps the notch row by 1dp, or fractional pixels leave a
       * gap in the side borders. Padding gives back what a thicker border
       * takes: no layout shift.
       */}
      <View
        className={cn(
          "-mt-[1px] min-h-[49px] justify-center rounded-b-[4px] pt-[1px]",
          thick
            ? "border-x-2 border-b-2 px-[14px] pb-[6px]"
            : "border-x border-b px-[15px] pb-[7px]",
          color,
        )}
      >
        {children}
      </View>
      <FieldError message={error} />
    </View>
  );
}
