import type { BarcodeScanningResult } from "expo-camera";

/** A code read by the camera, before any parsing. */
export type ScannedCode = Pick<BarcodeScanningResult, "type" | "data">;
