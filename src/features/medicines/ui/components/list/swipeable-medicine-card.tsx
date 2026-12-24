import { SymbolView } from "expo-symbols";
import { useTranslation } from "react-i18next";
import { Pressable, Text } from "react-native";
import Swipeable, {
  type SwipeableMethods,
} from "react-native-gesture-handler/ReanimatedSwipeable";
import Animated, {
  type SharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";
import { useRef } from "react";

import { MedicineCard, type MedicineCardProps } from "./medicine-card";

type SwipeableMedicineCardProps = MedicineCardProps & {
  onDelete: () => void;
  /** Lets the list close the card that was open before. */
  onOpen: (card: SwipeableMethods) => void;
};

/** Android list card: a swipe to the left uncovers "Delete", as on iOS. */
export function SwipeableMedicineCard({
  item,
  onPress,
  onDelete,
  onOpen,
}: SwipeableMedicineCardProps) {
  const swipeableRef = useRef<SwipeableMethods>(null);

  return (
    <Swipeable
      ref={swipeableRef}
      friction={1.5}
      overshootRight={false}
      onSwipeableWillOpen={() => {
        if (swipeableRef.current) onOpen(swipeableRef.current);
      }}
      renderRightActions={(progress, _translation, card) => (
        <DeleteAction
          progress={progress}
          onPress={() => {
            card.close();
            onDelete();
          }}
        />
      )}
    >
      <MedicineCard item={item} onPress={onPress} onDelete={onDelete} />
    </Swipeable>
  );
}

type DeleteActionProps = {
  /** 0 while the card is closed. */
  progress: SharedValue<number>;
  onPress: () => void;
};

function DeleteAction({ progress, onPress }: DeleteActionProps) {
  const { t } = useTranslation();
  // The button lies under the closed card and would show around its corners.
  const style = useAnimatedStyle(() => ({
    opacity: progress.value > 0 ? 1 : 0,
  }));

  return (
    // Hidden from TalkBack: the card already has a "delete" accessibility action.
    <Animated.View
      style={style}
      importantForAccessibility="no-hide-descendants"
    >
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        className="mr-4 w-24 flex-1 items-center justify-center gap-1 rounded-2xl bg-red-600 active:bg-red-700"
      >
        <SymbolView
          name={{ android: "delete" }}
          tintColor="#FFFFFF"
          size={24}
        />
        <Text className="text-xs font-medium text-white" numberOfLines={1}>
          {t("medicineDetails.deleteConfirm")}
        </Text>
      </Pressable>
    </Animated.View>
  );
}
