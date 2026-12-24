import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useRef } from "react";
import { FormProvider, useForm } from "react-hook-form";

import type { ScannedProduct } from "@/features/scanner/types/scanner-types";
import { useFormHeaderButtons } from "@/hooks/use-form-header-buttons";

import { createMedicineFormSchema } from "../../schemas/medicine-form-schema";
import type { MedicineFormValues } from "../../types/medicine-types";
import { MedicineFormFields } from "../components/form/medicine-form-fields";

type MedicineFormProps = {
  mode: "create" | "edit";
  defaultValues: MedicineFormValues;
  addingPackage?: boolean;
  submitLabel: string;
  /** Saves the values; returns true on success (the form then closes). */
  onSubmit: (values: MedicineFormValues) => boolean;
  /** Opens the code scanner; without it the scan button is hidden. */
  onScan?: () => void;
  /** Last scanned package; every new object is written into the form. */
  scanned?: ScannedProduct | null;
  /** Leaves the form: after a successful save or on Cancel. */
  onClose: () => void;
};

/**
 * Medicine form: validation (react-hook-form + zod) and the Cancel / Save
 * actions in the navigation bar. Fields are platform-specific: native SwiftUI
 * Form on iOS, React Native layout on Android (MedicineFormFields).
 */
export function MedicineForm({
  mode,
  defaultValues,
  addingPackage = false,
  submitLabel,
  onSubmit,
  onScan,
  scanned = null,
  onClose,
}: MedicineFormProps) {
  // React Compiler would cache <FormProvider>: `form` is one mutable object, so
  // the fields would never get a new formState and would not show errors.
  "use no memo";

  const isCreate = mode === "create";

  const schema = useMemo(
    () => createMedicineFormSchema({ requirePackage: isCreate }),
    [isCreate],
  );
  const form = useForm<MedicineFormValues>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const { setValue } = form;
  useEffect(() => {
    if (!scanned) return;
    setValue("barcode", scanned.gtin);
    setValue("batch", scanned.batch);
    if (scanned.expiryDate) {
      setValue("monthOnly", false);
      setValue("expiryDate", scanned.expiryDate, { shouldValidate: true });
    }
  }, [scanned, setValue]);

  const saved = useRef(false);
  const save = () =>
    void form.handleSubmit((values) => {
      if (saved.current) return;
      saved.current = onSubmit(values);
      if (saved.current) onClose();
    })();

  useFormHeaderButtons({
    saveLabel: submitLabel,
    onSave: save,
    onCancel: onClose,
  });

  return (
    <FormProvider {...form}>
      <MedicineFormFields
        showPackage={isCreate}
        locked={addingPackage}
        onScan={onScan}
        scanned={scanned}
      />
    </FormProvider>
  );
}
