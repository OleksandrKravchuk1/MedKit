import type { PackageStatus } from "@/constants/medicine";

export type PackageSwipeTargets = {
  /** Status after a swipe of the row to the right. */
  right: PackageStatus | null;
  /** Status after a swipe of the row to the left. */
  left: PackageStatus | null;
};

/** What a swipe does with a package row; same directions as on iOS. */
export function getPackageSwipeTargets(
  status: PackageStatus,
): PackageSwipeTargets {
  return status === "active"
    ? { right: "used", left: "discarded" }
    : { right: null, left: "active" };
}
