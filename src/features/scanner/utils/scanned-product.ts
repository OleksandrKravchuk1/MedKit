import { parseGs1, toGtin14 } from "@/lib/gs1";

import type { ScannedCode, ScannedProduct } from "../types/scanner-types";

/** Reads the product from a scanned code; null when it is not a product code. */
export function toScannedProduct({
  type,
  data,
}: ScannedCode): ScannedProduct | null {
  if (type === "datamatrix") {
    const gs1 = parseGs1(data);
    return (
      gs1 && { gtin: gs1.gtin, expiryDate: gs1.expiryDate, batch: gs1.batch }
    );
  }

  const gtin = toGtin14(data);
  return gtin === null ? null : { gtin, expiryDate: null, batch: null };
}
