import { Controller, useFormContext } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Text, View } from "react-native";

import { FieldLabel } from "@/components/form/field";
import { FormScrollView } from "@/components/form/form-scroll-view";
import { SelectField } from "@/components/form/select-field";
import { TextField } from "@/components/form/text-field";
import { Button } from "@/components/ui/button";
import { MEDICINE_FORMS } from "@/constants/medicine";
import { TagChips } from "@/features/tags/ui/components/tag-chips";
import { useTags } from "@/features/tags/hooks/use-tags";
import type { ScannedProduct } from "@/features/scanner/types/scanner-types";

import { useScrollToInvalidField } from "../../../hooks/form/use-scroll-to-invalid-field";
import type { MedicineFormValues } from "../../../types/medicine-types";
import { PackageFields } from "./package-fields";

export type MedicineFormFieldsProps = {
  showPackage: boolean;
  locked: boolean;
  /** Opens the code scanner; without it the scan button is hidden. */
  onScan?: () => void;
  /** Last scanned package, shown under the scan button. */
  scanned: ScannedProduct | null;
};

/**
 * Medicine form fields, Material-style React Native layout (Android).
 * iOS uses medicine-form-fields.ios.tsx (native SwiftUI Form).
 * State lives in the parent's react-hook-form (useFormContext).
 */
export function MedicineFormFields({
  showPackage,
  locked,
  onScan,
  scanned,
}: MedicineFormFieldsProps) {
  const { t } = useTranslation();
  const { data: tags } = useTags();
  const { control, formState, getValues } =
    useFormContext<MedicineFormValues>();
  const { errors } = formState;
  const { scrollRef, onTargetLayout } = useScrollToInvalidField(formState);

  return (
    <FormScrollView
      ref={scrollRef}
      className="flex-1 bg-background"
      contentContainerClassName="gap-5 p-4 pb-10"
      showsVerticalScrollIndicator={false}
    >
      {locked ? (
        <View className="rounded-xl bg-primary-soft p-3">
          <Text className="text-sm text-foreground">
            {t("medicineForm.addingPackageNotice", { name: getValues("name") })}
          </Text>
        </View>
      ) : null}

      {onScan ? (
        <View className="gap-2">
          <Button
            title={t("medicineForm.scan")}
            variant="outline"
            onPress={onScan}
          />
          {scanned ? (
            <Text className="text-sm text-muted">
              {scanned.batch
                ? t("medicineForm.scannedWithBatch", {
                    code: scanned.gtin,
                    batch: scanned.batch,
                  })
                : t("medicineForm.scanned", { code: scanned.gtin })}
            </Text>
          ) : null}
          {/* A known code opens the form with the medicine locked. */}
          {scanned && !locked ? (
            <Text className="text-sm text-muted">
              {t("medicineForm.scannedNew")}
            </Text>
          ) : null}
        </View>
      ) : null}

      {/* A locked medicine cannot be edited: only its new package is shown. */}
      {locked ? null : (
        <>
          <View onLayout={onTargetLayout("name")}>
            <Controller
              control={control}
              name="name"
              render={({ field }) => (
                <TextField
                  label={t("medicineForm.name")}
                  placeholder={t("medicineForm.namePlaceholder")}
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  error={errors.name?.message}
                />
              )}
            />
          </View>

          <View onLayout={onTargetLayout("form")}>
            <Controller
              control={control}
              name="form"
              render={({ field }) => (
                <SelectField
                  label={t("medicineForm.form")}
                  value={field.value}
                  options={MEDICINE_FORMS.map((form) => ({
                    value: form,
                    label: t(`medicineForms.${form}`),
                  }))}
                  onChange={field.onChange}
                  error={errors.form?.message}
                />
              )}
            />
          </View>

          <View onLayout={onTargetLayout("dosage")}>
            <Controller
              control={control}
              name="dosage"
              render={({ field }) => (
                <TextField
                  label={t("medicineForm.dosage")}
                  placeholder={t("medicineForm.dosagePlaceholder")}
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  error={errors.dosage?.message}
                />
              )}
            />
          </View>
        </>
      )}

      {showPackage ? (
        <View onLayout={onTargetLayout("package")}>
          <PackageFields />
        </View>
      ) : null}

      {locked ? null : (
        <>
          <Controller
            control={control}
            name="tagIds"
            render={({ field }) => (
              <View>
                <FieldLabel>{t("medicineForm.tags")}</FieldLabel>
                <TagChips
                  tags={tags}
                  selectedIds={field.value}
                  onChange={field.onChange}
                />
              </View>
            )}
          />

          <View onLayout={onTargetLayout("notes")}>
            <Controller
              control={control}
              name="notes"
              render={({ field }) => (
                <TextField
                  label={t("medicineForm.notes")}
                  placeholder={t("medicineForm.notesPlaceholder")}
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  multiline
                  textAlignVertical="top"
                  style={{ minHeight: 88 }}
                  error={errors.notes?.message}
                />
              )}
            />
          </View>
        </>
      )}
    </FormScrollView>
  );
}
