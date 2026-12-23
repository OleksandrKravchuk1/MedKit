import { matchScan } from "../scan-match";

const CODE = "04006381333931";

describe("matchScan", () => {
  it("accepts any code when creating a medicine", () => {
    expect(matchScan(null, null)).toBe("match");
    expect(matchScan({ id: 1 }, null)).toBe("match");
  });

  it("accepts the code of the medicine the package is added to", () => {
    expect(matchScan({ id: 1 }, { id: 1, barcode: CODE })).toBe("match");
  });

  it("accepts an unknown code when the medicine has none yet", () => {
    expect(matchScan(null, { id: 1, barcode: null })).toBe("match");
  });

  it("reports a code that belongs to another medicine", () => {
    expect(matchScan({ id: 2 }, { id: 1, barcode: null })).toBe(
      "otherMedicine",
    );
  });

  it("reports an unknown code when the medicine has a different one", () => {
    expect(matchScan(null, { id: 1, barcode: CODE })).toBe("otherCode");
  });
});
