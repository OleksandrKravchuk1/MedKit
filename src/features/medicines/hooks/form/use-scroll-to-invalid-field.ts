import { useEffect, useRef } from "react";
import type { LayoutChangeEvent } from "react-native";
import type { FormState } from "react-hook-form";
import type { KeyboardAwareScrollViewRef } from "react-native-keyboard-controller";

import type { MedicineFormValues } from "../../types/medicine-types";
import {
  getFirstInvalidField,
  type InvalidField,
} from "../../utils/first-invalid-field";

// The package card holds both of its fields, so they share one scroll target.
export type ScrollTarget = Exclude<InvalidField, "quantity" | "expiryDate">;

const TOP_GAP = 8;

/**
 * After every failed save, scrolls to the first invalid field. Targets must be
 * direct children of the scroll content and report their layout.
 */
export function useScrollToInvalidField(
  formState: FormState<MedicineFormValues>,
) {
  const scrollRef = useRef<KeyboardAwareScrollViewRef>(null);
  const offsets = useRef<Partial<Record<ScrollTarget | "package", number>>>({});
  const handledSubmit = useRef(0);
  // Read during render: subscribes to the form state.
  const { submitCount } = formState;

  useEffect(() => {
    // Only a new submit scrolls: errors also change while typing.
    if (submitCount === handledSubmit.current) return;
    handledSubmit.current = submitCount;

    const field = getFirstInvalidField(formState.errors);
    if (!field) return;
    const target =
      field === "expiryDate" || field === "quantity" ? "package" : field;
    const offset = offsets.current[target];
    if (offset === undefined) return;

    scrollRef.current?.scrollTo({
      y: Math.max(offset - TOP_GAP, 0),
      animated: true,
    });
  }, [submitCount, formState]);

  const onTargetLayout =
    (target: ScrollTarget | "package") => (event: LayoutChangeEvent) => {
      offsets.current[target] = event.nativeEvent.layout.y;
    };

  return { scrollRef, onTargetLayout };
}
