import { toScannedProduct } from "../scanned-product";

describe("toScannedProduct", () => {
  it("takes the code, expiry date and batch from a DataMatrix", () => {
    const data = "01040063813339311727053110AB12\x1D21SERIAL";

    expect(toScannedProduct({ type: "datamatrix", data })).toEqual({
      gtin: "04006381333931",
      expiryDate: "2027-05-31",
      batch: "AB12",
    });
  });

  it("gives an EAN-13 the same code as the DataMatrix, without package data", () => {
    expect(toScannedProduct({ type: "ean13", data: "4006381333931" })).toEqual({
      gtin: "04006381333931",
      expiryDate: null,
      batch: null,
    });
  });

  it.each([
    ["datamatrix", "https://example.com"],
    ["ean13", "4006381333932"],
  ])("returns null for a %s that is not a product code", (type, data) => {
    expect(toScannedProduct({ type, data })).toBeNull();
  });
});
