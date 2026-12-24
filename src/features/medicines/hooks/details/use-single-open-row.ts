import { useRef } from "react";
import type { SwipeableMethods } from "react-native-gesture-handler/ReanimatedSwipeable";

/** Returns an onOpen handler that keeps only one swipeable row open. */
export function useSingleOpenRow() {
  const openRowRef = useRef<SwipeableMethods>(null);

  return (row: SwipeableMethods) => {
    if (openRowRef.current !== row) openRowRef.current?.close();
    openRowRef.current = row;
  };
}
