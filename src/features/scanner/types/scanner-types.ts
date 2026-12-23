import type { BarcodeScanningResult } from "expo-camera";

/** A code read by the camera, before any parsing. */
export type ScannedCode = Pick<BarcodeScanningResult, "type" | "data">;

/** What a scanned code tells about the package. */
export type ScannedProduct = {
  /** 14 digits, the same for the barcode and the DataMatrix of a package. */
  gtin: string;
  /** 'YYYY-MM-DD'; null when the code has no valid date (always for EAN). */
  expiryDate: string | null;
  batch: string | null;
};
