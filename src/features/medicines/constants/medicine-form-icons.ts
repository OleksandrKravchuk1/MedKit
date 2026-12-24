import type { AndroidSymbol } from "expo-symbols";

import type { MedicineForm } from "@/constants/medicine";

/**
 * Material Symbol for each medicine form (Android list cards). iOS rows use
 * SF Symbols from medicine-form-symbols.ts: keep the two in step.
 */
export const MEDICINE_FORM_ICON = {
  tablets: "medication",
  capsules: "pill",
  syrup: "medication_liquid",
  drops: "water_drop",
  ointment: "healing",
  spray: "sanitizer",
  other: "medical_services",
} as const satisfies Record<MedicineForm, AndroidSymbol>;
