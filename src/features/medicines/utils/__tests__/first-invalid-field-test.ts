import { getFirstInvalidField } from "../first-invalid-field";

const error = { type: "custom", message: "validation.tooLong" };

describe("getFirstInvalidField", () => {
  it("returns null when there are no errors", () => {
    expect(getFirstInvalidField({})).toBeNull();
  });

  it.each([
    ["name", "form"],
    ["form", "dosage"],
    ["dosage", "expiryDate"],
    ["expiryDate", "quantity"],
    ["quantity", "notes"],
  ] as const)("returns %s before %s, as on the screen", (first, second) => {
    expect(getFirstInvalidField({ [second]: error, [first]: error })).toBe(
      first,
    );
  });

  it("returns null when only fields that are not on the screen are invalid", () => {
    expect(getFirstInvalidField({ barcode: error, batch: error })).toBeNull();
  });
});
