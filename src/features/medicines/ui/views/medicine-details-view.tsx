import { useTranslation } from "react-i18next";
import { ScrollView, Text, View } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

import { Button } from "@/components/ui/button";
import type { PackageStatus } from "@/constants/medicine";

import { useSingleOpenRow } from "../../hooks/details/use-single-open-row";
import type { MedicineDetails } from "../../types/medicine-types";
import { ActivePackageRow } from "../components/details/active-package-row";
import { ArchivedPackageRow } from "../components/details/archived-package-row";
import { MedicineSummary } from "../components/details/medicine-summary";
import { PackageArchive } from "../components/details/package-archive";
import { SwipeablePackageRow } from "../components/details/swipeable-package-row";

export type MedicineDetailsViewProps = {
  details: MedicineDetails;
  onDelete: () => void;
  onAddPackage: () => void;
  onPackageUsed: (packageId: number) => void;
  onPackageDiscarded: (packageId: number) => void;
  onPackageRestored: (packageId: number) => void;
  onChangeExpiry: (packageId: number, iso: string) => void;
};

/**
 * Medicine details, React Native layout (Android). Shows ready data and
 * reports actions through callbacks; loading, navigation and writes are in
 * the route.
 */
export function MedicineDetailsView({
  details,
  onDelete,
  onAddPackage,
  onPackageUsed,
  onPackageDiscarded,
  onPackageRestored,
  onChangeExpiry,
}: MedicineDetailsViewProps) {
  const { t } = useTranslation();
  const { medicine, activePackages, archivedPackages, tags } = details;
  const handleRowOpen = useSingleOpenRow();

  const setStatus = (packageId: number, status: PackageStatus) => {
    if (status === "used") onPackageUsed(packageId);
    else if (status === "discarded") onPackageDiscarded(packageId);
    else onPackageRestored(packageId);
  };

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        className="flex-1 bg-background"
        contentContainerClassName="gap-4 p-4 pb-10"
      >
        <MedicineSummary medicine={medicine} tags={tags} />

        <View className="gap-2">
          <View className="flex-row items-center justify-between">
            <Text className="text-base font-semibold text-foreground">
              {t("medicineDetails.packages")}
            </Text>
            <Button
              title={t("medicineDetails.addPackage")}
              variant="ghost"
              size="sm"
              onPress={onAddPackage}
            />
          </View>
          {activePackages.length === 0 ? (
            <Text className="text-muted">
              {t("medicineDetails.noActivePackages")}
            </Text>
          ) : (
            activePackages.map((pkg) => (
              <SwipeablePackageRow
                key={pkg.id}
                status={pkg.status}
                onSetStatus={(status) => setStatus(pkg.id, status)}
                onOpen={handleRowOpen}
              >
                <ActivePackageRow
                  pkg={pkg}
                  onUsed={() => onPackageUsed(pkg.id)}
                  onDiscarded={() => onPackageDiscarded(pkg.id)}
                  onChangeExpiry={(iso) => onChangeExpiry(pkg.id, iso)}
                />
              </SwipeablePackageRow>
            ))
          )}
        </View>

        {archivedPackages.length > 0 ? (
          <PackageArchive count={archivedPackages.length}>
            {archivedPackages.map((pkg) => (
              <SwipeablePackageRow
                key={pkg.id}
                status={pkg.status}
                onSetStatus={(status) => setStatus(pkg.id, status)}
                onOpen={handleRowOpen}
              >
                <ArchivedPackageRow
                  pkg={pkg}
                  onRestore={() => onPackageRestored(pkg.id)}
                />
              </SwipeablePackageRow>
            ))}
          </PackageArchive>
        ) : null}

        <Button
          title={t("medicineDetails.delete")}
          variant="danger"
          onPress={onDelete}
          className="mt-2"
        />
      </ScrollView>
    </GestureHandlerRootView>
  );
}
