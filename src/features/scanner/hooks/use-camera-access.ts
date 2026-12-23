import { useCameraPermissions } from "expo-camera";
import { useEffect } from "react";
import { AppState, Linking } from "react-native";

/**
 * Camera permission, rechecked whenever the app returns to the foreground
 * (the user may change it in system settings). `granted` is null until the
 * first check. `enable` shows the system prompt while it is still allowed,
 * otherwise opens the app's system settings.
 */
export function useCameraAccess() {
  const [permission, requestPermission, getPermission] = useCameraPermissions();

  useEffect(() => {
    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") void getPermission();
    });
    return () => subscription.remove();
  }, [getPermission]);

  const canAskAgain = permission?.canAskAgain ?? true;

  const enable = async () => {
    if (canAskAgain) {
      await requestPermission();
    } else {
      await Linking.openSettings();
    }
  };

  return { granted: permission?.granted ?? null, canAskAgain, enable };
}
