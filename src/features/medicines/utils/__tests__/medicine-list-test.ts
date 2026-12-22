import type { Medicine, MedicineTag } from "@/db/schema";

import type {
  ListPackageRow,
  MedicineListItem,
} from "../../types/medicine-types";
import { buildMedicineList, filterMedicines } from "../medicine-list";

const TODAY = "2027-03-20";

function medicine(id: number, name: string): Medicine {
  return {
    id,
    name,
    form: "tablets",
    dosage: null,
    barcode: null,
    notes: null,
    createdAt: new Date(2027, 0, 1),
  };
}

function build(
  medicines: Medicine[],
  activePackages: ListPackageRow[] = [],
  links: MedicineTag[] = [],
) {
  return buildMedicineList({
    medicines,
    activePackages,
    links,
    today: TODAY,
    locale: "en",
  });
}

describe("buildMedicineList", () => {
  it("takes the nearest expiry among active packages", () => {
    const [item] = build(
      [medicine(1, "Nurofen")],
      [
        { medicineId: 1, expiryDate: "2027-09-01", quantity: 1 },
        { medicineId: 1, expiryDate: "2027-04-01", quantity: 1 },
      ],
    );

    expect(item.nearestExpiry).toBe("2027-04-01");
    expect(item.daysLeft).toBe(12);
    expect(item.status).toBe("soon");
  });

  it("counts packCount as the sum of package quantities", () => {
    const [item] = build(
      [medicine(1, "Nurofen")],
      [
        { medicineId: 1, expiryDate: "2027-09-01", quantity: 2 },
        { medicineId: 1, expiryDate: "2027-04-01", quantity: 3 },
      ],
    );

    expect(item.packCount).toBe(5);
  });

  it("marks a medicine without active packages as 'none'", () => {
    const [item] = build([medicine(1, "Nurofen")]);

    expect(item).toMatchObject({
      nearestExpiry: null,
      daysLeft: null,
      packCount: 0,
      status: "none",
    });
  });

  it("collects tag ids of each medicine", () => {
    const items = build(
      [medicine(1, "Nurofen"), medicine(2, "Aspirin")],
      [],
      [
        { medicineId: 1, tagId: 10 },
        { medicineId: 1, tagId: 20 },
      ],
    );

    expect(items.find((m) => m.id === 1)?.tagIds).toEqual([10, 20]);
    expect(items.find((m) => m.id === 2)?.tagIds).toEqual([]);
  });

  it("sorts by nearest expiry, then by name; no packages go last", () => {
    const items = build(
      [
        medicine(1, "No packages"),
        medicine(2, "Zyrtec"),
        medicine(3, "Aspirin"),
        medicine(4, "Later"),
      ],
      [
        { medicineId: 2, expiryDate: "2027-04-01", quantity: 1 },
        { medicineId: 3, expiryDate: "2027-04-01", quantity: 1 },
        { medicineId: 4, expiryDate: "2027-10-01", quantity: 1 },
      ],
    );

    expect(items.map((m) => m.name)).toEqual([
      "Aspirin",
      "Zyrtec",
      "Later",
      "No packages",
    ]);
  });
});

describe("filterMedicines", () => {
  const items: MedicineListItem[] = build(
    [medicine(1, "Нурофен"), medicine(2, "Аспірин"), medicine(3, "Зіртек")],
    [],
    [
      { medicineId: 1, tagId: 10 },
      { medicineId: 2, tagId: 20 },
      { medicineId: 3, tagId: 10 },
      { medicineId: 3, tagId: 30 },
    ],
  );

  const names = (result: MedicineListItem[]) =>
    result.map((m) => m.name).sort();

  it("returns everything without a search or tags", () => {
    expect(filterMedicines(items, "", [])).toHaveLength(3);
  });

  it("searches by name ignoring case and surrounding spaces", () => {
    expect(names(filterMedicines(items, "  НУРО ", []))).toEqual(["Нурофен"]);
  });

  it("keeps medicines having any of the selected tags", () => {
    expect(names(filterMedicines(items, "", [20, 30]))).toEqual([
      "Аспірин",
      "Зіртек",
    ]);
  });

  it("combines search and tags", () => {
    expect(names(filterMedicines(items, "зір", [10]))).toEqual(["Зіртек"]);
    expect(filterMedicines(items, "аспі", [10])).toEqual([]);
  });
});
