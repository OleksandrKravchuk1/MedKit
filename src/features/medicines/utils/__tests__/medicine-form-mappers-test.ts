import type { Medicine } from "@/db/schema";

import { EMPTY_MEDICINE_FORM } from "../../constants/medicine-form-constants";
import {
  toFormValues,
  toMedicineInput,
  toPackageInput,
} from "../medicine-form-mappers";

const medicine: Medicine = {
  id: 1,
  name: "Nurofen",
  form: "syrup",
  dosage: null,
  barcode: null,
  notes: null,
  createdAt: new Date(2027, 0, 1),
};

describe("toFormValues", () => {
  it("fills the form from a medicine; empty package fields", () => {
    expect(toFormValues(medicine, [{ id: 10 }, { id: 20 }])).toEqual({
      ...EMPTY_MEDICINE_FORM,
      name: "Nurofen",
      form: "syrup",
      dosage: "",
      notes: "",
      tagIds: [10, 20],
    });
  });

  it("keeps dosage and notes when present", () => {
    const values = toFormValues(
      { ...medicine, dosage: "200 mg", notes: "after meals" },
      [],
    );

    expect(values.dosage).toBe("200 mg");
    expect(values.notes).toBe("after meals");
  });
});

describe("barcode", () => {
  it("survives editing a medicine", () => {
    const barcode = "04006381333931";
    const values = toFormValues({ ...medicine, barcode }, []);

    expect(toMedicineInput(values).barcode).toBe(barcode);
  });
});

describe("toMedicineInput", () => {
  it("keeps only medicine fields", () => {
    const input = toMedicineInput({
      ...EMPTY_MEDICINE_FORM,
      name: "Nurofen",
      tagIds: [10],
      expiryDate: "2027-03-20",
      quantity: 3,
    });

    expect(input).toEqual({
      name: "Nurofen",
      form: "tablets",
      dosage: "",
      notes: "",
      tagIds: [10],
      barcode: null,
    });
  });
});

describe("toPackageInput", () => {
  it("takes expiry date, quantity and batch", () => {
    const input = toPackageInput({
      ...EMPTY_MEDICINE_FORM,
      expiryDate: "2027-03-20",
      quantity: 3,
      batch: "AB12",
    });

    expect(input).toEqual({
      expiryDate: "2027-03-20",
      quantity: 3,
      batch: "AB12",
    });
  });

  it("throws without an expiry date", () => {
    expect(() => toPackageInput(EMPTY_MEDICINE_FORM)).toThrow();
  });
});
