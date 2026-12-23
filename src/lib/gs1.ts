import { isIsoDate, toLastDayOfMonth } from "./dates";

/*
 * GS1 DataMatrix content: fields written one after another, each starting with
 * an application identifier (AI) that tells what the value means, e.g.
 * "01" + GTIN, "17" + expiry date, "10" + batch, "21" + serial number.
 */

export type Gs1Data = {
  /** 14 digits. */
  gtin: string;
  /** 'YYYY-MM-DD'; null when missing or not a real date. */
  expiryDate: string | null;
  batch: string | null;
  serial: string | null;
};

/** Ends a variable-length field unless it is the last one. */
const GROUP_SEPARATOR = "\x1D";

/** Some scanners put it first to say "this is a GS1 DataMatrix". */
const SYMBOLOGY_PREFIX = "]d2";

const GTIN_LENGTH = 14;
const MAX_TEXT_LENGTH = 20;

/**
 * Length of a whole field (AI included) by the first two digits of its AI, for
 * fields that need no separator after them. All others run to the separator.
 */
const FIXED_FIELD_LENGTHS: Record<string, number | undefined> = {
  "00": 20,
  "01": 16,
  "02": 16,
  "03": 16,
  "04": 18,
  "11": 8,
  "12": 8,
  "13": 8,
  "14": 8,
  "15": 8,
  "16": 8,
  "17": 8,
  "18": 8,
  "19": 8,
  "20": 4,
  "31": 10,
  "32": 10,
  "33": 10,
  "34": 10,
  "35": 10,
  "36": 10,
  "41": 16,
};

/**
 * Reads the medicine data from a scanned DataMatrix. Returns null when there
 * is no valid GTIN, i.e. the code is not a GS1 code of a product.
 */
export function parseGs1(raw: string): Gs1Data | null {
  let gtin: string | null = null;
  let expiryDate: string | null = null;
  let batch: string | null = null;
  let serial: string | null = null;

  for (const field of splitFields(raw)) {
    const value = field.slice(2);

    switch (field.slice(0, 2)) {
      case "01":
        gtin = value.length === GTIN_LENGTH ? toGtin14(value) : null;
        break;
      case "17":
        expiryDate = parseExpiryDate(value);
        break;
      case "10":
        batch = parseText(value);
        break;
      case "21":
        serial = parseText(value);
        break;
    }
  }

  return gtin === null ? null : { gtin, expiryDate, batch, serial };
}

/**
 * EAN-8, UPC-A, EAN-13 or GTIN-14 → 14 digits, padded with leading zeros, so
 * that the barcode and the DataMatrix of one package give the same code.
 * Returns null for any other length or a wrong check digit.
 */
export function toGtin14(code: string): string | null {
  if (!/^(\d{8}|\d{12,14})$/.test(code)) return null;

  const gtin = code.padStart(GTIN_LENGTH, "0");
  return hasValidCheckDigit(gtin) ? gtin : null;
}

/** Splits the code into fields, each still starting with its AI. */
function splitFields(raw: string): string[] {
  const data = raw.startsWith(SYMBOLOGY_PREFIX)
    ? raw.slice(SYMBOLOGY_PREFIX.length)
    : raw;
  const fields: string[] = [];
  let position = 0;

  while (position < data.length) {
    // Also covers a leading separator and one after a fixed-length field.
    if (data[position] === GROUP_SEPARATOR) {
      position += 1;
      continue;
    }

    const separator = data.indexOf(GROUP_SEPARATOR, position);
    const limit = separator === -1 ? data.length : separator;
    const fixedLength = FIXED_FIELD_LENGTHS[data.slice(position, position + 2)];
    const end =
      fixedLength === undefined
        ? limit
        : Math.min(position + fixedLength, limit);

    fields.push(data.slice(position, end));
    position = end;
  }

  return fields;
}

/** "YYMMDD" → 'YYYY-MM-DD'; day "00" means the last day of the month. */
function parseExpiryDate(value: string): string | null {
  const match = /^(\d{2})(\d{2})(\d{2})$/.exec(value);
  if (!match) return null;

  const [, year, month, day] = match;
  const isMonthOnly = day === "00";
  const iso = `20${year}-${month}-${isMonthOnly ? "01" : day}`;

  if (!isIsoDate(iso)) return null;
  return isMonthOnly ? toLastDayOfMonth(iso) : iso;
}

/**
 * Batch or serial. A longer value than GS1 allows means the separator was
 * lost and other fields are glued to it, so it can't be trusted.
 */
function parseText(value: string): string | null {
  return value.length > 0 && value.length <= MAX_TEXT_LENGTH ? value : null;
}

/** GS1 check: digits weighted 3, 1, 3, 1… must add up to a multiple of 10. */
function hasValidCheckDigit(gtin: string): boolean {
  const sum = [...gtin].reduce(
    (total, digit, index) => total + Number(digit) * (index % 2 === 0 ? 3 : 1),
    0,
  );
  return sum % 10 === 0;
}
