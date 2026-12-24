import { SymbolView } from "expo-symbols";
import { Controller, useFormContext, useWatch } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Pressable, View } from "react-native";

import { FieldLabel } from "@/components/form/field";
import { FormScrollView } from "@/components/form/form-scroll-view";
import { TextField } from "@/components/form/text-field";
import { TAG_COLOR_PALETTE, TAG_NAME_MAX_LENGTH } from "@/constants/tags";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { cn } from "@/lib/cn";

import type { TagFormValues } from "../../types/tag-types";
import { normalizeTagColor, readableTextColor } from "../../utils/tag-color";
import { TagBadge } from "./tag-badge";

/**
 * Tag form fields, React Native layout (Android): name, a colour palette and
 * a "#RRGGBB" field for any other colour.
 * iOS uses tag-form-fields.ios.tsx (SwiftUI Form with ColorPicker).
 */
export function TagFormFields() {
  const { t } = useTranslation();
  const { control, formState } = useFormContext<TagFormValues>();
  const { errors } = formState;
  const { colors } = useThemeColors();
  const name = useWatch({ control, name: "name" });

  return (
    <FormScrollView
      className="flex-1 bg-background"
      contentContainerClassName="gap-5 p-4 pb-10"
    >
      <Controller
        control={control}
        name="name"
        render={({ field }) => (
          <TextField
            label={t("tagEditor.name")}
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            maxLength={TAG_NAME_MAX_LENGTH}
            autoFocus
            error={errors.name?.message}
          />
        )}
      />

      <Controller
        control={control}
        name="color"
        render={({ field }) => {
          // The field holds the typed text; it may not be a colour yet.
          const current = normalizeTagColor(field.value);

          return (
            <View className="gap-4">
              <View>
                <FieldLabel>{t("tagEditor.color")}</FieldLabel>
                <View className="flex-row flex-wrap gap-2">
                  {TAG_COLOR_PALETTE.map((color) => {
                    const selected = current === color;
                    return (
                      <Pressable
                        key={color}
                        accessibilityRole="radio"
                        accessibilityState={{ selected }}
                        accessibilityLabel={color}
                        onPress={() => field.onChange(color)}
                        className={cn(
                          "h-[48px] w-[48px] items-center justify-center rounded-full",
                          selected && "border-2 border-foreground",
                        )}
                      >
                        <View
                          className="h-[40px] w-[40px] items-center justify-center rounded-full"
                          style={{ backgroundColor: color }}
                        >
                          {selected ? (
                            <SymbolView
                              name={{
                                ios: "checkmark",
                                android: "check",
                                web: "check",
                              }}
                              tintColor={readableTextColor(color)}
                              size={20}
                            />
                          ) : null}
                        </View>
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              <TextField
                label={t("tagEditor.colorCode")}
                placeholder="#RRGGBB"
                value={field.value}
                onChangeText={field.onChange}
                onBlur={field.onBlur}
                autoCapitalize="characters"
                autoCorrect={false}
                // Room for a pasted code with spaces around it.
                maxLength={9}
                error={errors.color?.message}
              />

              <View className="flex-row">
                <TagBadge
                  tag={{
                    name: name.trim() || t("tagEditor.name"),
                    color: current ?? colors.muted,
                  }}
                />
              </View>
            </View>
          );
        }}
      />
    </FormScrollView>
  );
}
