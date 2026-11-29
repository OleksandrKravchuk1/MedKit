import type { MedicineForm } from "@/constants/medicine";

/** SF Symbol for each medicine form (iOS list rows). */
export const MEDICINE_FORM_SYMBOL = {
  tablets: "pills.fill",
  capsules: "capsule.portrait.fill",
  syrup: "waterbottle.fill",
  drops: "drop.fill",
  ointment: "bandage.fill",
  spray: "humidifier.and.droplets.fill",
  other: "cross.case.fill",
} as const satisfies Record<MedicineForm, string>;
