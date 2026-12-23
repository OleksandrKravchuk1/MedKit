import type { Medicine } from "@/db/schema";

export type ScanMatch = "match" | "otherMedicine" | "otherCode";

/**
 * Whether a scanned package can go to the medicine it is being added to.
 * `owner` is the medicine saved with the scanned code, `current` the one the
 * package is being added to; null when there is none.
 */
export function matchScan(
  owner: Pick<Medicine, "id"> | null,
  current: Pick<Medicine, "id" | "barcode"> | null,
): ScanMatch {
  if (!current) return "match";
  if (owner) return owner.id === current.id ? "match" : "otherMedicine";
  return current.barcode === null ? "match" : "otherCode";
}
