import { router } from "expo-router";
import { useTranslation } from "react-i18next";

import { SettingsView } from "@/features/settings/ui/views/settings-view";

export default function SettingsScreen() {
  const { i18n } = useTranslation();

  return (
    <SettingsView
      // Formatted texts (i18n.t outside hooks) are cached by React Compiler;
      // a new key rebuilds them after a language change.
      key={i18n.language}
      onOpenTag={(id) =>
        router.push({ pathname: "/tag/[id]", params: { id: String(id) } })
      }
      onAddTag={() => router.push("/tag/new")}
    />
  );
}
