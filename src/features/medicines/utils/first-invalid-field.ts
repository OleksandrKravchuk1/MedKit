import type { MedicineFormValues } from "../types/medicine-types";

/** Fields that can show an error, in the order they stand on the screen. */
const FIELD_ORDER = [
  "name",
  "form",
  "dosage",
  "expiryDate",
  "quantity",
  "notes",
] as const satisfies readonly (keyof MedicineFormValues)[];

export type InvalidField = (typeof FIELD_ORDER)[number];

export function getFirstInvalidField(
  errors: Partial<Record<keyof MedicineFormValues, unknown>>,
): InvalidField | null {
  return FIELD_ORDER.find((field) => errors[field]) ?? null;
}
