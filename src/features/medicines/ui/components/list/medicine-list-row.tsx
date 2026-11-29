import type { MedicineListItem } from "../../../types/medicine-types";

export type MedicineListRowProps = {
  item: MedicineListItem;
  onPress: () => void;
  onDelete: () => void;
};

export function MedicineListRow(_props: MedicineListRowProps) {
  return null;
}
