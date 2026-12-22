import { EMPTY_MEDICINE_FORM } from "../../constants/medicine-form-constants";
import type { MedicineFormValues } from "../../types/medicine-types";
import { createMedicineFormSchema } from "../medicine-form-schema";

const valid: MedicineFormValues = {
  ...EMPTY_MEDICINE_FORM,
  name: "Nurofen",
  expiryDate: "2027-03-20",
};

/** Paths and messages of all validation issues, or [] when valid. */
function issues(values: MedicineFormValues, requirePackage = true) {
  const result = createMedicineFormSchema({ requirePackage }).safeParse(values);
  return result.success
    ? []
    : result.error.issues.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message,
      }));
}

describe("createMedicineFormSchema", () => {
  it("accepts valid values", () => {
    expect(issues(valid)).toEqual([]);
  });

  it("requires an expiry date when creating", () => {
    expect(issues({ ...valid, expiryDate: null })).toEqual([
      { path: "expiryDate", message: "validation.expiryRequired" },
    ]);
  });

  it("does not require an expiry date when editing", () => {
    expect(issues({ ...valid, expiryDate: null }, false)).toEqual([]);
  });

  it("rejects an invalid date", () => {
    expect(issues({ ...valid, expiryDate: "2027-02-30" })).toEqual([
      { path: "expiryDate", message: "validation.invalidDate" },
    ]);
  });

  it("rejects a name of spaces only", () => {
    expect(issues({ ...valid, name: "   " })).toEqual([
      { path: "name", message: "validation.nameRequired" },
    ]);
  });

  it("trims the name", () => {
    const result = createMedicineFormSchema({ requirePackage: true }).parse({
      ...valid,
      name: "  Nurofen  ",
    });

    expect(result.name).toBe("Nurofen");
  });

  it.each([
    [0, "validation.quantityMin"],
    [1000, "validation.quantityMax"],
    [1.5, "validation.quantityInteger"],
  ])("rejects quantity %p with %s", (quantity, message) => {
    expect(issues({ ...valid, quantity })).toEqual([
      { path: "quantity", message },
    ]);
  });
});
