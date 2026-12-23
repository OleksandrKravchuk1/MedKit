import { parseGs1, toGtin14, type Gs1Data } from "../gs1";

const GS = "\x1D";
const GTIN = "04006381333931";
const GTIN_FIELD = `01${GTIN}`;

/** Expected result for GTIN; the other fields are null unless given. */
function parsed(fields: Partial<Gs1Data> = {}): Gs1Data {
  return { gtin: GTIN, expiryDate: null, batch: null, serial: null, ...fields };
}

describe("parseGs1", () => {
  it("reads GTIN, expiry date, batch and serial", () => {
    expect(parseGs1(`${GTIN_FIELD}1727053110155078${GS}2110028130`)).toEqual(
      parsed({
        expiryDate: "2027-05-31",
        batch: "155078",
        serial: "10028130",
      }),
    );
  });

  it("reads fields in any order", () => {
    expect(parseGs1(`21SN1${GS}10AB12${GS}17270531${GTIN_FIELD}`)).toEqual(
      parsed({ expiryDate: "2027-05-31", batch: "AB12", serial: "SN1" }),
    );
  });

  it.each([
    ["the ]d2 prefix", "]d2"],
    ["a leading separator", GS],
    ["the ]d2 prefix with a separator", `]d2${GS}`],
  ])("ignores %s", (_, prefix) => {
    expect(parseGs1(`${prefix}${GTIN_FIELD}17270531`)).toEqual(
      parsed({ expiryDate: "2027-05-31" }),
    );
  });

  it("allows a separator after a fixed-length field", () => {
    expect(parseGs1(`${GTIN_FIELD}${GS}17270531${GS}10AB12`)).toEqual(
      parsed({ expiryDate: "2027-05-31", batch: "AB12" }),
    );
  });

  it.each([
    ["270400", "2027-04-30"],
    ["270200", "2027-02-28"],
    ["280200", "2028-02-29"],
  ])("reads day 00 in %s as the last day of the month", (value, expected) => {
    expect(parseGs1(`${GTIN_FIELD}17${value}`)?.expiryDate).toBe(expected);
  });

  it.each(["270231", "271301", "270001", "27AB01"])(
    "drops the impossible date %s and keeps the other fields",
    (value) => {
      expect(parseGs1(`${GTIN_FIELD}17${value}10AB12`)).toEqual(
        parsed({ batch: "AB12" }),
      );
    },
  );

  it("does not take digits inside a value for a field", () => {
    expect(parseGs1(`${GTIN_FIELD}2117280101${GS}17270531`)).toEqual(
      parsed({ expiryDate: "2027-05-31", serial: "17280101" }),
    );
  });

  it("skips other fields of fixed length", () => {
    expect(parseGs1(`${GTIN_FIELD}1125010117270531`)).toEqual(
      parsed({ expiryDate: "2027-05-31" }),
    );
  });

  it("skips other fields of variable length up to the separator", () => {
    expect(parseGs1(`${GTIN_FIELD}710123${GS}17270531`)).toEqual(
      parsed({ expiryDate: "2027-05-31" }),
    );
  });

  it("keeps a batch of 20 characters, the GS1 limit", () => {
    const batch = "A".repeat(20);

    expect(parseGs1(`${GTIN_FIELD}10${batch}`)?.batch).toBe(batch);
  });

  it("drops a batch over the limit: its separator was lost", () => {
    expect(parseGs1(`${GTIN_FIELD}10${"A".repeat(21)}`)).toEqual(parsed());
  });

  it.each([
    ["date", "172705"],
    ["batch", "10"],
  ])("drops a %s cut off at the end of the code", (_, field) => {
    expect(parseGs1(`${GTIN_FIELD}${field}`)).toEqual(parsed());
  });

  it.each([
    ["empty text", ""],
    ["a link", "https://example.com"],
    ["a code without GTIN", "1727053110AB12"],
    ["a cut off GTIN", "010400638133393"],
    ["a wrong check digit", "010400638133393217270531"],
    // A scanned sample: the extra zero also shifts every field after it.
    ["an extra digit in GTIN", "010345312000000111709112510ABCD1234"],
  ])("returns null for %s", (_, raw) => {
    expect(parseGs1(raw)).toBeNull();
  });
});

describe("toGtin14", () => {
  it.each([
    ["EAN-8", "96385074", "00000096385074"],
    ["UPC-A", "036000291452", "00036000291452"],
    ["EAN-13", "4006381333931", GTIN],
    ["GTIN-14", GTIN, GTIN],
  ])("writes %s as 14 digits", (_, code, expected) => {
    expect(toGtin14(code)).toBe(expected);
  });

  it("returns null for a wrong check digit", () => {
    expect(toGtin14("4006381333932")).toBeNull();
  });

  it.each(["", "123", "40063813339", "040063813339310", "400638133393A"])(
    "returns null for %p: wrong length or not only digits",
    (code) => {
      expect(toGtin14(code)).toBeNull();
    },
  );
});
