import { cssInterop } from "nativewind";
import type { Ref } from "react";
import {
  KeyboardAwareScrollView,
  type KeyboardAwareScrollViewProps,
  type KeyboardAwareScrollViewRef,
} from "react-native-keyboard-controller";

// Third-party component: map className props to styles for NativeWind.
cssInterop(KeyboardAwareScrollView, {
  className: "style",
  contentContainerClassName: "contentContainerStyle",
});

type FormScrollViewProps = KeyboardAwareScrollViewProps & {
  className?: string;
  contentContainerClassName?: string;
  ref?: Ref<KeyboardAwareScrollViewRef>;
};

/**
 * Scroll container for forms: keeps the focused input above the keyboard and,
 * on iOS, insets content below the (translucent) navigation header.
 */
export function FormScrollView({ children, ...props }: FormScrollViewProps) {
  return (
    <KeyboardAwareScrollView
      bottomOffset={24}
      keyboardShouldPersistTaps="handled"
      contentInsetAdjustmentBehavior="automatic"
      {...props}
    >
      {children}
    </KeyboardAwareScrollView>
  );
}
