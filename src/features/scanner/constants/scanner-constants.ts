import type { BarcodeType } from "expo-camera";

/** Codes printed on medicine packages: EAN barcodes and GS1 DataMatrix. */
export const SCANNED_BARCODE_TYPES: BarcodeType[] = [
  "ean13",
  "ean8",
  "datamatrix",
];
