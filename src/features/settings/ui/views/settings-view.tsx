import Constants from "expo-constants";
import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ScrollView, View } from "react-native";

import { LoadingView } from "@/components/feedback/loading-view";
import { SelectField } from "@/components/form/select-field";
import { TimePickerDialog } from "@/components/form/time-picker-dialog";
import {
  LANGUAGE_SETTINGS,
  REMIND_DAYS_MAX,
  REMIND_DAYS_MIN,
  type LanguageSetting,
} from "@/constants/settings";
import { useNotificationPermission } from "@/features/notifications/hooks/use-notification-permission";
import { useConfirmDeleteTag } from "@/features/tags/hooks/use-confirm-delete-tag";
import { useTags } from "@/features/tags/hooks/use-tags";
import { useThemeColors } from "@/hooks/use-theme-colors";
import { applyLanguage } from "@/i18n";
import { formatRemindDaysBefore } from "@/i18n/format";
import { runSafely } from "@/lib/alerts";
import { timeToDate } from "@/lib/dates";

import { useSettings } from "../../hooks/use-settings";
import {
  setLanguage,
  setNotifyTime,
  setRemindDaysBefore,
} from "../../mutations/settings-mutations";
import { SettingsIconButton } from "../components/settings-icon-button";
import { SettingsRow } from "../components/settings-row";
import { SettingsSection } from "../components/settings-section";

export type SettingsViewProps = {
  onOpenTag: (id: number) => void;
  onAddTag: () => void;
};

/** Android: settings as Material-style cards of rows. */
export function SettingsView({ onOpenTag, onAddTag }: SettingsViewProps) {
  const { t } = useTranslation();
  const { colors } = useThemeColors();
  const { data: tags } = useTags();
  const confirmDeleteTag = useConfirmDeleteTag();
  const { data: settings, isLoading } = useSettings();
  const [timePickerOpen, setTimePickerOpen] = useState(false);
  const notifications = useNotificationPermission();

  if (isLoading) return <LoadingView />;

  const days = settings.remindDaysBefore;
  const version = Constants.expoConfig?.version;

  const languageLabels: Record<LanguageSetting, string> = {
    system: t("settings.languageSystem"),
    uk: t("settings.languageUk"),
    en: t("settings.languageEn"),
  };

  const changeDays = (next: number) =>
    runSafely(() => setRemindDaysBefore(next));

  const changeLanguage = (value: LanguageSetting) => {
    runSafely(() => setLanguage(value));
    void applyLanguage(value);
  };

  return (
    <ScrollView
      className="flex-1 bg-background"
      contentContainerClassName="gap-6 p-4 pb-10"
    >
      <SettingsSection
        title={t("settings.sectionReminders")}
        footer={t("settings.remindersFooter")}
      >
        {notifications.allowed === false ? (
          <SettingsRow
            label={t("settings.notificationsOff")}
            value={t("settings.notificationsOffHint")}
            onPress={() => void notifications.enable()}
            leading={
              <SymbolView
                name={{
                  ios: "bell.slash.fill",
                  android: "notifications_off",
                  web: "notifications_off",
                }}
                tintColor={colors.danger}
                size={22}
              />
            }
          />
        ) : null}
        <SettingsRow
          label={formatRemindDaysBefore(days)}
          trailing={
            <View className="flex-row gap-2">
              <SettingsIconButton
                tonal
                accessibilityLabel={`${formatRemindDaysBefore(days)} −1`}
                disabled={days <= REMIND_DAYS_MIN}
                onPress={() => changeDays(days - 1)}
              >
                <SymbolView
                  name={{ ios: "minus", android: "remove", web: "remove" }}
                  tintColor={colors.foreground}
                  size={22}
                />
              </SettingsIconButton>
              <SettingsIconButton
                tonal
                accessibilityLabel={`${formatRemindDaysBefore(days)} +1`}
                disabled={days >= REMIND_DAYS_MAX}
                onPress={() => changeDays(days + 1)}
              >
                <SymbolView
                  name={{ ios: "plus", android: "add", web: "add" }}
                  tintColor={colors.foreground}
                  size={22}
                />
              </SettingsIconButton>
            </View>
          }
        />
        <SettingsRow
          label={t("settings.notifyTime")}
          value={settings.notifyTime}
          onPress={() => setTimePickerOpen(true)}
        />
      </SettingsSection>

      {timePickerOpen ? (
        <TimePickerDialog
          value={timeToDate(settings.notifyTime)}
          onChange={(date) => runSafely(() => setNotifyTime(date))}
          onClose={() => setTimePickerOpen(false)}
        />
      ) : null}

      <SettingsSection title={t("settings.sectionLanguage")}>
        <View className="px-4 py-3">
          <SelectField
            label={t("settings.language")}
            value={settings.language}
            options={LANGUAGE_SETTINGS.map((value) => ({
              value,
              label: languageLabels[value],
            }))}
            onChange={changeLanguage}
          />
        </View>
      </SettingsSection>

      <SettingsSection title={t("settings.sectionTags")}>
        {tags.map((item) => (
          <SettingsRow
            key={item.id}
            label={item.name}
            onPress={() => onOpenTag(item.id)}
            leading={
              <View
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
            }
            trailing={
              <SettingsIconButton
                accessibilityLabel={t("settings.deleteTag")}
                onPress={() => confirmDeleteTag(item)}
              >
                <SymbolView
                  name={{ ios: "trash", android: "delete", web: "delete" }}
                  tintColor={colors.muted}
                  size={22}
                />
              </SettingsIconButton>
            }
          />
        ))}
        <SettingsRow
          label={t("settings.addTag")}
          onPress={onAddTag}
          leading={
            <SymbolView
              name={{ ios: "plus", android: "add", web: "add" }}
              tintColor={colors.primary}
              size={20}
            />
          }
        />
      </SettingsSection>

      <SettingsSection title={t("settings.sectionAbout")}>
        <SettingsRow label={t("settings.version")} value={version ?? "—"} />
      </SettingsSection>
    </ScrollView>
  );
}
