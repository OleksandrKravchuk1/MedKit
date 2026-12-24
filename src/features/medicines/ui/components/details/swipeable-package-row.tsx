import { type AndroidSymbol, SymbolView } from "expo-symbols";
import { type ReactNode, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, Text } from "react-native";
import Swipeable, {
  type SwipeableMethods,
} from "react-native-gesture-handler/ReanimatedSwipeable";
import Animated, {
  type SharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";

import type { PackageStatus } from "@/constants/medicine";
import { cn } from "@/lib/cn";

import { getPackageSwipeTargets } from "../../../utils/package-swipe";

/** Look of the action that moves a package to the given status. */
const ACTIONS = {
  used: {
    icon: "check",
    labelKey: "package.markUsed",
    className: "bg-green-700 active:bg-green-800",
  },
  discarded: {
    icon: "delete",
    labelKey: "package.markDiscarded",
    className: "bg-red-600 active:bg-red-700",
  },
  active: {
    icon: "undo",
    labelKey: "package.restore",
    className: "bg-primary active:bg-primary/80",
  },
} as const satisfies Record<
  PackageStatus,
  { icon: AndroidSymbol; labelKey: string; className: string }
>;

type SwipeablePackageRowProps = {
  status: PackageStatus;
  onSetStatus: (status: PackageStatus) => void;
  /** Lets the screen close the row that was open before. */
  onOpen: (row: SwipeableMethods) => void;
  children: ReactNode;
};

/** Android package row: a swipe uncovers a status action, as on iOS. */
export function SwipeablePackageRow({
  status,
  onSetStatus,
  onOpen,
  children,
}: SwipeablePackageRowProps) {
  const swipeableRef = useRef<SwipeableMethods>(null);
  const targets = getPackageSwipeTargets(status);

  const renderAction = (target: PackageStatus, className: string) =>
    function renderActions(
      progress: SharedValue<number>,
      _translation: SharedValue<number>,
      row: SwipeableMethods,
    ) {
      return (
        <StatusAction
          target={target}
          progress={progress}
          className={className}
          onPress={() => {
            row.close();
            onSetStatus(target);
          }}
        />
      );
    };

  return (
    <Swipeable
      ref={swipeableRef}
      friction={1.5}
      overshootLeft={false}
      overshootRight={false}
      onSwipeableWillOpen={() => {
        if (swipeableRef.current) onOpen(swipeableRef.current);
      }}
      // A finger moving right uncovers the left side, and the other way round.
      renderLeftActions={
        targets.right ? renderAction(targets.right, "mr-2") : undefined
      }
      renderRightActions={
        targets.left ? renderAction(targets.left, "ml-2") : undefined
      }
    >
      {children}
    </Swipeable>
  );
}

type StatusActionProps = {
  target: PackageStatus;
  /** 0 while the row is closed. */
  progress: SharedValue<number>;
  className: string;
  onPress: () => void;
};

function StatusAction({
  target,
  progress,
  className,
  onPress,
}: StatusActionProps) {
  const { t } = useTranslation();
  const action = ACTIONS[target];
  // The button lies under the closed row and would show around its corners.
  const style = useAnimatedStyle(() => ({
    opacity: progress.value > 0 ? 1 : 0,
  }));

  return (
    // Hidden from TalkBack: the row's own buttons do the same.
    <Animated.View
      style={style}
      importantForAccessibility="no-hide-descendants"
    >
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        className={cn(
          "w-28 flex-1 items-center justify-center gap-1 rounded-xl",
          action.className,
          className,
        )}
      >
        <SymbolView
          name={{ android: action.icon }}
          tintColor="#FFFFFF"
          size={24}
        />
        <Text className="text-xs font-medium text-white" numberOfLines={1}>
          {t(action.labelKey)}
        </Text>
      </Pressable>
    </Animated.View>
  );
}
