import "@/global.css";

import {
  router,
  Stack,
  ThemeProvider,
  type ErrorBoundaryProps,
} from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import * as SystemUI from "expo-system-ui";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { KeyboardProvider } from "react-native-keyboard-controller";

import { ErrorFallback } from "@/components/feedback/error-fallback";
import { StateView } from "@/components/feedback/state-view";
import { DEFAULT_TAGS } from "@/constants/tags";
import { navigationThemes } from "@/constants/theme";
import { useDatabaseReady } from "@/db/use-database-ready";
import { useNotificationSync } from "@/features/notifications/hooks/use-notification-sync";
import { useReminderTap } from "@/features/notifications/hooks/use-reminder-tap";
import { useApplySavedLanguage } from "@/features/settings/hooks/use-apply-saved-language";
import { useOnboardingDone } from "@/features/settings/hooks/use-onboarding-done";
import { useThemeColors } from "@/hooks/use-theme-colors";
// Importing @/i18n also initializes it, before any screen renders.
import i18n from "@/i18n";
import { showNotificationsInForeground } from "@/lib/notifications";

// Keep the native splash visible until the database is migrated and seeded.
void SplashScreen.preventAutoHideAsync();

showNotificationsInForeground();

/**
 * Catches render errors anywhere in the app (routes without their own
 * boundary bubble up here) and shows a retry screen instead of a blank one.
 */
export function ErrorBoundary(props: ErrorBoundaryProps) {
  // The error may happen before the root layout hides the splash screen.
  useEffect(() => {
    SplashScreen.hide();
  }, []);

  return <ErrorFallback {...props} />;
}

/** First-launch tags, named in the current language. */
const getDefaultTags = () =>
  DEFAULT_TAGS.map(({ key, color }) => ({
    name: i18n.t(`defaultTags.${key}`),
    color,
  }));

export default function RootLayout() {
  const { t } = useTranslation();
  const { scheme, colors } = useThemeColors();
  const { ready: databaseReady, error } = useDatabaseReady(getDefaultTags);
  const languageReady = useApplySavedLanguage(databaseReady);
  const onboarding = useOnboardingDone(databaseReady);

  const ready = databaseReady && languageReady && !onboarding.isLoading;

  // Schedule only after onboarding: by then the permission is answered.
  useNotificationSync(ready && onboarding.done);
  useReminderTap(ready && onboarding.done, (medicineId) =>
    // navigate, not push: if this medicine's screen is already on top, reuse it
    // instead of stacking a duplicate.
    router.navigate({
      pathname: "/medicine/[id]",
      params: { id: String(medicineId) },
    }),
  );

  useEffect(() => {
    if (ready || error) SplashScreen.hide();
  }, [ready, error]);

  // Android draws edge-to-edge, and the status/navigation bar areas show the
  // root window background (white by default). Use the header and tab bar
  // colour so both bars blend into the system bars, as on iOS. Screens paint
  // their own `bg-background`, so the window colour is visible only there.
  useEffect(() => {
    void SystemUI.setBackgroundColorAsync(colors.card);
  }, [colors.card]);

  if (!ready && !error) return null;

  if (error) {
    return (
      <KeyboardProvider>
        <ThemeProvider value={navigationThemes[scheme]}>
          <StatusBar style="auto" />
          <StateView
            tone="error"
            title={t("app.databaseFailed")}
            description={error.message}
          />
        </ThemeProvider>
      </KeyboardProvider>
    );
  }

  return (
    <KeyboardProvider>
      <ThemeProvider value={navigationThemes[scheme]}>
        <StatusBar style="auto" />
        <Stack screenOptions={{ headerBackButtonDisplayMode: "minimal" }}>
          <Stack.Protected guard={!onboarding.done}>
            <Stack.Screen
              name="onboarding"
              options={{
                headerShown: false,
              }}
            />
          </Stack.Protected>

          <Stack.Protected guard={onboarding.done}>
            <Stack.Screen
              name="(tabs)"
              options={{
                headerShown: false,
              }}
            />
            <Stack.Screen
              name="medicine/new"
              options={{
                presentation: "modal",
                title: t("navigation.newMedicine"),
              }}
            />
            <Stack.Screen
              name="medicine/[id]"
              options={{
                title: t("navigation.medicine"),
              }}
            />
            <Stack.Screen
              name="medicine/[id]/edit"
              options={{
                presentation: "modal",
                title: t("navigation.editMedicine"),
              }}
            />
            <Stack.Screen
              name="tag/new"
              options={{
                presentation: "modal",
                title: t("tagEditor.newTitle"),
              }}
            />
            <Stack.Screen
              name="tag/[id]"
              options={{
                presentation: "modal",
                title: t("tagEditor.editTitle"),
              }}
            />
            <Stack.Screen
              name="scanner"
              options={{
                presentation: "modal",
                title: t("navigation.scanner"),
              }}
            />
          </Stack.Protected>
        </Stack>
      </ThemeProvider>
    </KeyboardProvider>
  );
}
